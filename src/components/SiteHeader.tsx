'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LightControl } from './LightControl';
import { SiteMenu } from './SiteMenu';

// The two red pages are opened in the dark, so they carry no
// menu and no light switch: they are always red.
const BARE = ['/night', '/pack/3am'];

// Quiet until pointed at. The current page stays filled in, and the Full Pack
// keeps an outline so the paid part always reads as its own thing.
const link = 'rys-hover inline-flex min-h-[2.5rem] items-center whitespace-nowrap rounded-full border px-3.5 text-[0.95rem] no-underline aria-[current=page]:border-line aria-[current=page]:bg-surface';
const plain = `${link} border-transparent text-ink`;
// The offer is gold and glows; once someone owns the pack the link settles back to an outline.
const offer = 'rys-gold inline-flex min-h-[2.5rem] items-center whitespace-nowrap rounded-full px-4 text-[0.95rem] font-medium no-underline ml-2';
const pack = `${link} border-gold aria-[current=page]:!border-gold text-gold`;

export function SiteHeader() {
  const path = usePathname();
  const bare = BARE.includes(path);
  const here = (href: string) => ((href === '/pack' ? path.startsWith('/pack') : path === href) ? ('page' as const) : undefined);
  return (
    <header className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 pb-2 pt-4 sm:px-8">
      <Link href="/" className="font-serif text-[1.3rem] min-[375px]:whitespace-nowrap sm:text-[1.35rem] leading-none text-ink no-underline">
        Reset Your Sleep
      </Link>
      {bare ? null : (
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <Link href="/" aria-current={here('/')} className={plain}>The five days</Link>
          <Link href="/log" aria-current={here('/log')} className={plain}>Sleep log</Link>
          <Link href="/night" className={plain}>Awake in the night</Link>
          <Link href="/full-pack" aria-current={here('/full-pack')} className={`${offer} rys-not-owner`}>The Full Pack</Link>
          <Link href="/pack" aria-current={here('/pack')} className={`${pack} rys-owner`}>Your Full Pack</Link>
        </nav>
      )}
      <div className="flex shrink-0 items-center gap-2">
        {bare ? null : <div className="lg:hidden"><SiteMenu /></div>}
        {bare ? null : <LightControl />}
      </div>
    </header>
  );
}
