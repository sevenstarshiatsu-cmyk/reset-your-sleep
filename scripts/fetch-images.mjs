// Downloads the photos listed in src/content/images.json and saves each as a
// pre-shrunk JPEG at public/img/<slug>.jpg (at most 1800 pixels wide), so the
// originals of several megabytes never reach readers or the image optimiser.
// Also makes the link-preview picture, public/img/og.jpg, from the share slug.
// Runs before every build. A missing image never fails the build: the page
// simply leaves that picture out until it is available.
import { readFile, writeFile, access, mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const dir = new URL('../public/img/', import.meta.url);
await mkdir(dir, { recursive: true });
const { images, share } = JSON.parse(await readFile(new URL('../src/content/images.json', import.meta.url), 'utf8'));

const exists = (u) => access(u).then(() => true, () => false);

for (const img of images) {
  const out = new URL(`${img.slug}.jpg`, dir);
  if (await exists(out)) continue;
  try {
    const res = await fetch(img.url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const src = Buffer.from(await res.arrayBuffer());
    await writeFile(out, await sharp(src).rotate().resize({ width: 1800, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toBuffer());
    if (img.slug === share) {
      await writeFile(new URL('og.jpg', dir), await sharp(src).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 78, mozjpeg: true }).toBuffer());
    }
    console.log(`image: ${img.slug} saved`);
  } catch (e) {
    console.warn(`image: ${img.slug} not saved (${e.message})`);
  }
}
