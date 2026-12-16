import Link from 'next/link';
import { LightControl } from './LightControl';

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 pb-2 pt-4 sm:px-8">
      <Link href="/" className="font-serif text-[1.35rem] leading-none text-ink no-underline">
        Reset Your Sleep
      </Link>
      <LightControl />
    </header>
  );
}
