import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

// Shown for any address the site does not have, in place of the framework's
// bare default. Links are the three places a lost reader most likely wants.
export default function NotFound() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-20 sm:px-8">
      <h1 className="text-[2.4rem] leading-tight">That page is not here.</h1>
      <p className="mt-4 text-[1.05rem] text-muted">
        The link may be old, or mistyped. Everything in the reset is one step from the start page.
      </p>
      <ul className="mt-8 grid gap-3">
        <li>
          <Link href="/" className="text-gold underline underline-offset-4">The start page, with all five days</Link>
        </li>
        <li>
          <Link href="/wind-down" className="text-gold underline underline-offset-4">Tonight&rsquo;s wind-down</Link>
        </li>
        <li>
          <Link href="/night" className="text-gold underline underline-offset-4">Awake in the night</Link>
        </li>
      </ul>
    </article>
  );
}
