'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LightControl } from './LightControl';
import { SiteMenu } from './SiteMenu';

// The two red pages are opened in the dark, so they carry no menu.
const BARE = ['/night', '/pack/3am'];

const link = 'inline-flex min-h-[var(--rys-touch)] items-center text-[0.95rem] no-underline hover:text-gold aria-[current=page]:underline';

export function SiteHeader() {
  const path = usePathname();
  const bare = BARE.includes(path);
  const here = (href: string) => (path === href ? ('page' as const) : undefined);
  return (
    <header className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 pb-2 pt-4 sm:px-8">
      <Link href="/" className="whitespace-nowrap font-serif text-[1.35rem] leading-none text-ink no-underline">
        Reset Your Sleep
      </Link>
      {bare ? null : (
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          <Link href="/" aria-current={here('/')} className={`${link} text-ink`}>The five days</Link>
          <Link href="/log" aria-current={here('/log')} className={`${link} text-ink`}>Sleep log</Link>
          <Link href="/night" className={`${link} text-ink`}>Awake in the night</Link>
          <Link href="/full-pack" aria-current={here('/full-pack')} className={`${link} rys-not-owner text-gold`}>The Full Pack</Link>
          <Link href="/pack" aria-current={here('/pack')} className={`${link} rys-owner text-gold`}>Your Full Pack</Link>
        </nav>
      )}
      <div className="flex shrink-0 items-center gap-2.5">
        {bare ? null : <div className="lg:hidden"><SiteMenu /></div>}
        <LightControl />
      </div>
    </header>
  );
}
