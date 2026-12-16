import { existsSync } from 'node:fs';
import path from 'node:path';

/**
 * The two light levers as one figure: evening lamplight and morning sun,
 * folded into each other. Decorative; the words beside it carry the meaning.
 */
export function LightPair({ evening, morning }: { evening: string; morning: string }) {
  const has = (s: string) => existsSync(path.join(process.cwd(), 'public', 'img', `${s}.png`));
  if (!has(evening) || !has(morning)) return null;
  // Yang (morning) on the left and top, Yin (evening) on the right and bottom, turning clockwise.
  const dark = 'M100 0 A100 100 0 0 1 100 200 A50 50 0 0 1 100 100 A50 50 0 0 0 100 0 Z';
  return (
    <figure className="mx-auto w-full max-w-[22rem]">
      <svg viewBox="0 0 200 200" className="rys-image block h-auto w-full" aria-hidden="true">
        <defs>
          <clipPath id="lp-dark"><path d={dark} /></clipPath>
          <clipPath id="lp-whole"><circle cx="100" cy="100" r="100" /></clipPath>
        </defs>
        {/* Morning fills the whole circle; evening is laid over its half, so no gap is left between them. */}
        <image href={`/_next/image?url=%2Fimg%2F${morning}.png&w=640&q=70`} x="-70" y="0" width="300" height="200" preserveAspectRatio="xMidYMid slice" clipPath="url(#lp-whole)" />
        <image href={`/_next/image?url=%2Fimg%2F${evening}.png&w=640&q=70`} x="-30" y="0" width="300" height="200" preserveAspectRatio="xMidYMid slice" clipPath="url(#lp-dark)" />
        <circle cx="100" cy="50" r="8" fill="rgb(var(--rys-canvas))" fillOpacity="0.55" />
        <circle cx="100" cy="150" r="8" fill="rgb(var(--rys-deep))" fillOpacity="0.45" />
        <circle cx="100" cy="100" r="99.2" fill="none" stroke="rgb(var(--rys-ornament))" strokeWidth="1.2" />
      </svg>
      <figcaption className="mt-3 flex justify-between text-[0.85rem] text-muted">
        <span>Morning: bright and outside</span>
        <span>Evening: dim and warm</span>
      </figcaption>
    </figure>
  );
}
