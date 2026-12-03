import sources from './image-sources.json';
import generated from './images.generated.json';

// One typed entry per image. `src`, `width`, `height` come from the download script
// (content/images.generated.json); `alt` comes from content/image-sources.json.
export type SiteImage = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
};

type GeneratedEntry = { src: string; width: number; height: number; bytes: number };
const dimensions = generated as Record<string, GeneratedEntry>;

const byId = new Map<string, SiteImage>();
for (const source of sources) {
  const entry = dimensions[source.id];
  if (!entry) {
    // Fail the build loudly instead of shipping a broken image.
    throw new Error(`Image "${source.id}" is missing from images.generated.json. Run: npm run images`);
  }
  byId.set(source.id, {
    id: source.id,
    src: entry.src,
    width: entry.width,
    height: entry.height,
    alt: source.alt,
  });
}

export function getImage(id: string): SiteImage {
  const image = byId.get(id);
  if (!image) throw new Error(`Unknown image id: ${id}`);
  return image;
}

// All images whose id starts with the prefix, in page order. e.g. getGroup('pr/fashion-')
export function getGroup(prefix: string): SiteImage[] {
  return [...byId.values()].filter((img) => img.id.startsWith(prefix));
}
