import Image from 'next/image';
import { existsSync } from 'node:fs';
import path from 'node:path';

/**
 * The atmospheric photograph at the top of a page. It is decoration, so it
 * carries an empty alt and never holds information. The mode's image filter
 * dims and warms it after dusk and turns it red in red mode.
 */
export function Opener({ slug }: { slug: string }) {
  const file = path.join(process.cwd(), 'public', 'img', `${slug}.jpg`);
  if (!existsSync(file)) return null;
  return (
    <div className="relative mx-auto max-w-5xl overflow-hidden sm:mt-2 sm:rounded-2xl">
      <Image
        src={`/img/${slug}.jpg`}
        alt=""
        width={1024}
        height={688}
        priority
        sizes="(min-width: 1024px) 1024px, 100vw"
        className="rys-image block aspect-[5/2] w-full object-cover sm:aspect-[3/1]"
      />
    </div>
  );
}
