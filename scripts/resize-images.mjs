// Makes small WebP copies of every JPG photo in /public.
//
//   npm run images
//
// For public/blog/new-post.jpg it creates
//   public/blog/new-post-480.webp, -960.webp, -1024.webp, -1600.webp, -1920.webp
// Then use it in code with responsiveImage('/blog/new-post.jpg') from src/utils/responsiveImage.ts.
// Photos that already have up-to-date WebP copies are skipped, so it is safe to run any time.
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC_DIR = path.resolve('public');
// Must cover every width used in src/utils/responsiveImage.ts
const WIDTHS = [480, 960, 1024, 1600, 1920];
const QUALITY = 72;

async function* findPhotos(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* findPhotos(full);
    else if (/\.(jpe?g)$/i.test(entry.name)) yield full;
  }
}

async function isUpToDate(source, output) {
  try {
    return (await stat(output)).mtimeMs >= (await stat(source)).mtimeMs;
  } catch {
    return false;
  }
}

let made = 0;
for await (const photo of findPhotos(PUBLIC_DIR)) {
  const base = photo.replace(/\.(jpe?g)$/i, '');
  for (const width of WIDTHS) {
    const output = `${base}-${width}.webp`;
    if (await isUpToDate(photo, output)) continue;
    await sharp(photo)
      .rotate() // apply the camera's rotation
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(output);
    const kb = Math.round((await stat(output)).size / 1024);
    console.log(`${path.relative(PUBLIC_DIR, output)}  ${kb} KB`);
    made++;
  }
}
console.log(made ? `Done: ${made} WebP files written.` : 'All images are already up to date.');
