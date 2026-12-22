'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The Full Pack's background: the southern sky turning about its pole, the way
 * it does over Byron Bay, drawn as short star trails. It stays put while the
 * page scrolls over it.
 *
 * The sky is drawn once to a canvas and then only rotated, so the graphics
 * chip does the work and nothing runs per frame. It holds still for readers
 * who ask their device for less motion, or who press the button below.
 */

// Right ascension in hours, declination in degrees, magnitude.
const BRIGHT: [number, number, number][] = [
  // Southern Cross
  [12.443, -63.1, 0.8], [12.795, -59.69, 1.25], [12.519, -57.11, 1.6], [12.252, -58.75, 2.8], [12.356, -60.4, 3.6],
  // The Pointers
  [14.66, -60.83, -0.1], [14.064, -60.37, 0.6],
  // Canopus, Achernar, Sirius, Fomalhaut, Antares
  [6.399, -52.7, -0.7], [1.629, -57.24, 0.5], [6.752, -16.72, -1.5], [22.961, -29.62, 1.2], [16.49, -26.43, 1.0],
  // Carina, Vela, Puppis
  [9.22, -69.72, 1.7], [8.375, -59.51, 1.9], [9.285, -59.28, 2.2], [8.158, -47.34, 1.8], [9.133, -43.43, 2.2],
  [8.745, -54.71, 2.0], [9.369, -55.01, 2.5], [8.06, -40.0, 2.2],
  // Triangulum Australe, Hydrus, Pavo, Tucana, Grus, Phoenix
  [16.811, -69.03, 1.9], [15.919, -63.43, 2.8], [15.315, -68.68, 2.9], [0.429, -77.25, 2.8], [1.98, -61.57, 2.9],
  [3.787, -74.24, 3.2], [20.427, -56.74, 1.9], [22.308, -60.26, 2.9], [22.137, -46.96, 1.7], [0.438, -42.31, 2.4],
  // Scorpius, Sagittarius, Centaurus
  [17.56, -37.1, 1.6], [17.622, -43.0, 1.9], [18.403, -34.38, 1.8], [14.111, -36.37, 2.1], [12.692, -48.96, 2.2],
  [13.665, -53.47, 2.3],
];

const RAD = Math.PI / 180;
const FIELD = 80; // degrees of sky from the pole to the edge of the drawing
const STILL_KEY = 'rys:sky:still';

/** The same faint stars every time (mulberry32). */
function random(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** How close a point is to the Milky Way, 0 to 1. */
function milky(ra: number, dec: number) {
  const s = Math.sin(dec * RAD) * Math.sin(27.13 * RAD) + Math.cos(dec * RAD) * Math.cos(27.13 * RAD) * Math.cos((ra * 15 - 192.86) * RAD);
  return Math.exp(-((Math.asin(s) / RAD / 11) ** 2));
}

function draw(canvas: HTMLCanvasElement, css: number, px: number) {
  canvas.width = canvas.height = px;
  const g = canvas.getContext('2d');
  if (!g) return;
  const vars = getComputedStyle(canvas);
  const pale = vars.getPropertyValue('--sky-pale').trim();
  const gold = vars.getPropertyValue('--sky-gold').trim();
  g.scale(px / css, px / css);
  g.translate(css / 2, css / 2);
  g.lineCap = 'round';
  const scale = css / 2 / FIELD;

  // Facing south the sky turns clockwise, so later stars trail behind.
  const star = (ra: number, dec: number, width: number, alpha: number, sweep: number, colour: string) => {
    const r = (90 + dec) * scale;
    const head = -ra * 15 * RAD;
    const steps = 10;
    g.lineWidth = width;
    for (let i = 0; i < steps; i++) {
      const from = head - sweep * (1 - i / steps);
      g.strokeStyle = `rgb(${colour} / ${(alpha * 0.55 * ((i + 1) / steps) ** 1.6).toFixed(3)})`;
      g.beginPath();
      g.arc(0, 0, r, from, from + sweep / steps);
      g.stroke();
    }
    g.fillStyle = `rgb(${colour} / ${alpha})`;
    g.beginPath();
    g.arc(r * Math.cos(head), r * Math.sin(head), width * 0.75, 0, Math.PI * 2);
    g.fill();
  };

  const rnd = random(1088);
  const count = Math.round(500 + css * 0.45);
  for (let n = 0; n < count; ) {
    const dec = Math.sqrt(rnd()) * FIELD - 90;
    const ra = rnd() * 24;
    if (rnd() > 0.35 + 0.65 * milky(ra, dec)) continue;
    n++;
    const m = rnd() ** 3;
    star(ra, dec, 0.6 + m * 0.9, 0.16 + m * 0.5, (5 + rnd() * 16) * RAD, rnd() < 0.4 ? gold : pale);
  }
  for (const [ra, dec, mag] of BRIGHT) {
    const b = Math.max(0, Math.min(1, (3.8 - mag) / 4.6));
    star(ra, dec, 1.2 + b * 1.7, 0.6 + b * 0.4, 16 * RAD, b > 0.6 ? pale : gold);
  }
}

export function NightSky() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    try { setStill(localStorage.getItem(STILL_KEY) === '1'); } catch { /* private mode */ }
    const canvas = ref.current;
    if (!canvas) return;
    let size = 0;
    let timer = 0;
    const paint = (force: boolean) => {
      // The pole sits at the middle, 40% down (see .rys-sky canvas).
      const w = window.innerWidth;
      const h = window.innerHeight * 0.6;
      const need = Math.ceil((2 * Math.hypot(w / 2, h)) / 200) * 200 + 200;
      // Ignore small changes, such as a phone's address bar sliding away.
      if (!force && need <= size && need > size * 0.7) return;
      size = need;
      const px = Math.min(Math.round(need * Math.min(window.devicePixelRatio || 1, 2)), w < 768 ? 2400 : 3600);
      canvas.style.width = canvas.style.height = `${need}px`;
      draw(canvas, need, px);
      canvas.setAttribute('data-ready', '');
    };
    paint(true);
    const later = () => { window.clearTimeout(timer); timer = window.setTimeout(() => paint(false), 200); };
    window.addEventListener('resize', later);
    // The stars take the colours of the light mode: ivory and gold, amber, red.
    const watch = new MutationObserver(() => paint(true));
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });
    return () => { window.clearTimeout(timer); window.removeEventListener('resize', later); watch.disconnect(); };
  }, []);

  const toggle = () => {
    const next = !still;
    setStill(next);
    try { if (next) localStorage.setItem(STILL_KEY, '1'); else localStorage.removeItem(STILL_KEY); } catch { /* private mode */ }
  };

  return (
    <>
      <div className="rys-sky" data-still={still || undefined} aria-hidden="true">
        <div className="rys-sky-turn"><canvas ref={ref} /></div>
      </div>
      <button type="button" onClick={toggle} className="rys-sky-button rys-hover">
        {still ? 'Let the sky turn' : 'Hold the sky still'}
      </button>
    </>
  );
}
