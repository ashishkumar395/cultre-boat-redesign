// Downloads the Cultre Boat images listed in content/image-sources.json into public/images,
// checks each one is a real image, skips byte-identical duplicates, and writes
// content/images.generated.json (width, height, bytes) for the site to import.
//
// Usage:  npm run images            (skips files that already exist)
//         npm run images -- --force (re-downloads everything)
// Override the host for testing:  IMAGE_BASE_URL=http://localhost:8099 npm run images

import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const sizeOfModule = require('image-size');
const imageSize = sizeOfModule.imageSize ?? sizeOfModule;

const BASE_URL = process.env.IMAGE_BASE_URL ?? 'https://www.cultreboat.com';
const OUT_DIR = 'public/images';
const SOURCES = 'content/image-sources.json';
const MANIFEST = 'content/images.generated.json';
const FORCE = process.argv.includes('--force');
const CONCURRENCY = 6;
const RETRIES = 2;
const TIMEOUT_MS = 20000;
const LARGE_BYTES = 600 * 1024;

const sources = JSON.parse(await readFile(SOURCES, 'utf8'));
// Previous run's manifest, so images merged as duplicates are not downloaded again.
const previous = existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, 'utf8')) : {};

async function download(url) {
  let lastError;
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const type = res.headers.get('content-type') ?? '';
      if (!type.startsWith('image/')) throw new Error(`not an image (content-type: ${type || 'none'})`);
      const buffer = Buffer.from(await res.arrayBuffer());
      if (buffer.length === 0) throw new Error('empty response');
      return buffer;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

async function processSource(source) {
  const target = path.join(OUT_DIR, source.local);
  let buffer;
  const mergedInto = previous[source.id] && path.join('public', previous[source.id].src);
  if (!FORCE && existsSync(target)) {
    buffer = await readFile(target);
  } else if (!FORCE && mergedInto && existsSync(mergedInto)) {
    buffer = await readFile(mergedInto);
  } else {
    buffer = await download(BASE_URL + encodeURI(source.remote));
  }
  const { width, height } = imageSize(buffer); // throws if the bytes are not a valid image
  if (!width || !height) throw new Error('could not read image dimensions');
  return { source, buffer, width, height, hash: createHash('sha1').update(buffer).digest('hex') };
}

// Simple worker pool so we do not hammer the server with every request at once.
const results = [];
const failures = [];
let next = 0;
async function worker() {
  while (next < sources.length) {
    const source = sources[next++];
    try {
      results.push(await processSource(source));
      process.stdout.write('.');
    } catch (err) {
      failures.push({ id: source.id, url: BASE_URL + encodeURI(source.remote), reason: err.message });
      process.stdout.write('x');
    }
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));
console.log('\n');

// Keep the original order from image-sources.json.
const order = new Map(sources.map((s, i) => [s.id, i]));
results.sort((a, b) => order.get(a.source.id) - order.get(b.source.id));

// De-duplicate by content: the first image with a given hash owns the file,
// later identical images point at the same file instead of being stored twice.
const firstByHash = new Map();
const manifest = {};
const duplicates = [];
const large = [];
let totalBytes = 0;

for (const r of results) {
  const owner = firstByHash.get(r.hash);
  let local = r.source.local;
  if (owner) {
    local = owner.source.local;
    duplicates.push(`${r.source.id} is identical to ${owner.source.id}`);
  } else {
    firstByHash.set(r.hash, r);
    const target = path.join(OUT_DIR, local);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, r.buffer);
    totalBytes += r.buffer.length;
    if (r.buffer.length > LARGE_BYTES) large.push(`${r.source.id} (${Math.round(r.buffer.length / 1024)} KB)`);
  }
  manifest[r.source.id] = {
    src: `/images/${local}`,
    width: r.width,
    height: r.height,
    bytes: r.buffer.length,
  };
}

await mkdir(path.dirname(MANIFEST), { recursive: true });
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');

console.log(`Downloaded/verified: ${results.length} of ${sources.length}`);
console.log(`Stored on disk: ${firstByHash.size} files, ${(totalBytes / 1024 / 1024).toFixed(1)} MB`);
if (duplicates.length) console.log(`\nDuplicates merged:\n  ${duplicates.join('\n  ')}`);
if (large.length) console.log(`\nLarge files (consider re-compressing):\n  ${large.join('\n  ')}`);
if (failures.length) {
  console.error(`\nFAILED (${failures.length}):`);
  for (const f of failures) console.error(`  ${f.id}  ${f.url}  -> ${f.reason}`);
  process.exit(1);
}
console.log('\nAll images OK. Manifest written to', MANIFEST);
