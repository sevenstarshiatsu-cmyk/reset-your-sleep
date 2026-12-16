// Downloads the generated openers listed in src/content/images.json into
// public/img/<slug>.png. Runs before every build. A missing image never
// fails the build: the page simply shows no opener until it is available.
import { readFile, writeFile, access, mkdir } from 'node:fs/promises';
await mkdir(new URL('../public/img/', import.meta.url), { recursive: true });

const { images } = JSON.parse(await readFile(new URL('../src/content/images.json', import.meta.url), 'utf8'));

for (const img of images) {
  const out = new URL(`../public/img/${img.slug}.png`, import.meta.url);
  try { await access(out); continue; } catch {}
  try {
    const res = await fetch(img.url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(out, Buffer.from(await res.arrayBuffer()));
    console.log(`image: ${img.slug} downloaded`);
  } catch (e) {
    console.warn(`image: ${img.slug} not downloaded (${e.message})`);
  }
}
