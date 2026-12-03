# Cultre Boat: Design and PR page redesign

A web developer assignment: two pages of cultreboat.com rebuilt with Next.js, TypeScript and CSS Modules.

## Pages

- `/design`
- `/pr`

## What changed and why

| Change | Why |
|---|---|
| Section jump buttons | Reach any section without scrolling the whole page |
| Grids in place of repeating sliders | See the work at a glance, each picture shown once |
| Image rows share one height without cropping | A tidier layout that keeps each picture whole |
| One main heading per page, then section headings | Clearer structure for screen readers and search engines |
| Full-screen menu closes with Esc and keeps keyboard focus inside | Usable without a mouse |
| Images served at screen-appropriate sizes with `next/image` | Smaller downloads on phones |

Observed in the original page source (December 2026):

- PR page: 116 image tags for 58 different pictures, four `h1` headings, nine buttons without accessibility labels.
- The three Layouts images referenced by the Design page returned HTTP 404 when downloaded, so this version links to the Instagram highlights instead.

Page widths were checked at 375, 768 and 1440px.

## Run it

```bash
npm install
npm run dev
```

## Structure

- `app/` pages and their styles
- `components/` header and contact block
- `content/` wording and image list
- `scripts/fetch-images.mjs` downloads the images

Content and images belong to Cultre Boat. AI tools were used, as the brief allows.
