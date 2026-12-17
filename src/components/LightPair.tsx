import Image from 'next/image';
import { existsSync } from 'node:fs';
import path from 'node:path';

// Yang (morning) on the left and top, Yin (evening) on the right and bottom,
// turning clockwise. The Yin shape is drawn once and used as a mask.
const YIN = 'M100 0 A100 100 0 0 1 100 200 A50 50 0 0 1 100 100 A50 50 0 0 0 100 0 Z';
const MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><path d='${YIN}'/></svg>`,
)}")`;

/**
 * The two light levers as one figure: morning sun and evening lamplight,
 * folded into each other. Decorative; the words beside it carry the meaning.
 * Both photos are ordinary responsive images, so they load only as the reader
 * nears them, at the size the screen needs, and dim with night and red mode.
 */
export function LightPair({ evening, morning }: { evening: string; morning: string }) {
  const has = (s: string) => existsSync(path.join(process.cwd(), 'public', 'img', `${s}.jpg`));
  if (!has(evening) || !has(morning)) return null;
  const sizes = '(min-width: 768px) 352px, 88vw';
  return (
    <figure className="mx-auto w-full max-w-[22rem]">
      <div className="relative aspect-square overflow-hidden rounded-full ring-1 ring-[rgb(var(--rys-ornament))]">
        <Image src={`/img/${morning}.jpg`} alt="" fill sizes={sizes} className="rys-image object-cover object-[35%_50%]" />
        <div className="absolute inset-0" style={{ WebkitMaskImage: MASK, maskImage: MASK, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' }}>
          <Image src={`/img/${evening}.jpg`} alt="" fill sizes={sizes} className="rys-image object-cover object-[65%_50%]" />
        </div>
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="100" cy="50" r="8" fill="rgb(var(--rys-deep))" fillOpacity="0.45" />
          <circle cx="100" cy="150" r="8" fill="rgb(var(--rys-canvas))" fillOpacity="0.55" />
        </svg>
      </div>
      <figcaption className="mt-3 flex justify-between text-[0.85rem] text-muted">
        <span>Morning: bright and outside</span>
        <span>Evening: dim and warm</span>
      </figcaption>
    </figure>
  );
}
