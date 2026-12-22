// Draws the phone wallpaper for the paid area: the night half of the organ
// clock, dark and warm. Run with `node scripts/make-wallpaper.mjs`; it writes
// public/pack/organ-clock-wallpaper.png (1290 x 2796, an iPhone lock screen).
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import path from 'node:path';

// Playwright is a tool on the machine that draws this, not a dependency of the site.
const { chromium } = createRequire(import.meta.url)('playwright');

const font = (f) => readFileSync(path.join('node_modules/@fontsource/cormorant-garamond/files', f)).toString('base64');
const W = 1290, H = 2796, cx = W / 2, cy = 1700, R = 300;

const NIGHT = [
  [19, 'Pericardium', 'soften from the day'],
  [21, 'San Jiao', 'the gate into sleep'],
  [23, 'Gallbladder', 'the deep descent'],
  [1, 'Liver', 'the Blood comes home'],
  [3, 'Lung', 'the first breath of the day'],
  [5, 'Large Intestine', 'letting go; rise'],
];
// Midnight at the top, clockwise, twenty-four hours to the circle.
const ang = (h) => (h / 24) * 2 * Math.PI - Math.PI / 2;
const pt = (h, r) => [cx + r * Math.cos(ang(h)), cy + r * Math.sin(ang(h))];
const arc = (h0, h1, r) => { const [a, b] = pt(h0, r); const [c, d] = pt(h1, r); return `M${a} ${b} A${r} ${r} 0 0 1 ${c} ${d}`; };
const label = (h) => `${((h + 11) % 12) + 1}${h < 12 ? 'am' : 'pm'}`;

let marks = '';
for (const [h, organ, line] of NIGHT) {
  const mid = h + 1;
  const liver = organ === 'Liver';
  marks += `<path d="${arc(h + 0.08, h + 1.92, R)}" stroke="${liver ? '#C9A566' : '#6E5A3A'}" stroke-width="${liver ? 10 : 5}" fill="none" stroke-linecap="round"/>`;
  const [tx, ty] = pt(h, R - 44);
  marks += `<text x="${tx}" y="${ty + 10}" text-anchor="middle" font-size="26" fill="#8C7B62" font-family="Inter, sans-serif">${label(h)}</text>`;
  // Names sit outside the ring, reading away from it.
  const c = Math.cos(ang(mid)), s = Math.sin(ang(mid));
  const anchor = c < -0.3 ? 'end' : c > 0.3 ? 'start' : 'middle';
  const ox = cx + (R + 56) * c, oy = cy + (R + 56) * s - (s < -0.5 ? 44 : 0);
  marks += `<text x="${ox}" y="${oy}" text-anchor="${anchor}" font-size="${liver ? 54 : 42}" fill="${liver ? '#F5EEE0' : '#CDBFA6'}">${organ}</text>`;
  marks += `<text x="${ox}" y="${oy + 40}" text-anchor="${anchor}" font-size="29" font-style="italic" fill="#8C7B62">${line}</text>`;
}
const [ex, ey] = pt(7, R - 44);
marks += `<text x="${ex}" y="${ey + 10}" text-anchor="middle" font-size="26" fill="#8C7B62" font-family="Inter, sans-serif">7am</text>`;
// The day half: a faint line, unnamed.
marks += `<path d="${arc(7.08, 18.92, R)}" stroke="#3A3026" stroke-width="3" fill="none"/>`;

const html = `<!doctype html><html><head><style>
@font-face{font-family:CG;font-weight:400;src:url(data:font/woff2;base64,${font('cormorant-garamond-latin-400-normal.woff2')})}
@font-face{font-family:CG;font-weight:400;font-style:italic;src:url(data:font/woff2;base64,${font('cormorant-garamond-latin-400-italic.woff2')})}
html,body{margin:0;background:#15110D}
svg{display:block;font-family:CG,serif}
</style></head><body>
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><radialGradient id="g" cx="50%" cy="${(cy / H) * 100}%" r="60%"><stop offset="0" stop-color="#2A2118"/><stop offset="1" stop-color="#15110D"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>
${marks}
<text x="${cx}" y="${cy - 16}" text-anchor="middle" font-size="36" font-style="italic" fill="#C9A566">Your sleep is lighter now.</text>
<text x="${cx}" y="${cy + 36}" text-anchor="middle" font-size="36" font-style="italic" fill="#C9A566">Nothing is wrong.</text>
<text x="${cx}" y="${H - 300}" text-anchor="middle" font-size="34" fill="#6E5A3A" letter-spacing="6">HONOUR THE DUSK</text>
</svg></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/pack/organ-clock-wallpaper.png' });
await browser.close();
