import Link from 'next/link';
import Image from 'next/image';
import { existsSync } from 'node:fs';
import path from 'node:path';

const SOCIAL = [
  { name: 'Instagram', href: 'https://www.instagram.com/stevenboothacupuncture/', d: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-2.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z' },
  { name: 'Facebook', href: 'https://www.facebook.com/stevenboothacupuncture', d: 'M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5z' },
  { name: 'YouTube', href: 'https://www.youtube.com/@StevenBoothAcupuncture', d: 'M3 8.5A3.5 3.5 0 0 1 6.5 5h11A3.5 3.5 0 0 1 21 8.5v7a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 15.5zM10 9v6l5-3z' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@sevenstars.108', d: 'M14 3h3a4 4 0 0 0 4 4v3a7 7 0 0 1-4-1.3V15a6 6 0 1 1-6-6v3.2A2.8 2.8 0 1 0 14 15z' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/stevenallanbooth/', d: 'M4 9h4v11H4zm2-6a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm4 6h3.8v1.6A4 4 0 0 1 17.4 9C20 9 21 10.7 21 13.6V20h-4v-5.6c0-1.4-.4-2.3-1.6-2.3S14 13 14 14.4V20h-4z' },
];

export function SiteFooter() {
  const clinic = existsSync(path.join(process.cwd(), 'public', 'img', 'clinic.jpg'));
  return (
    <footer className="mt-8 border-t border-line">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 pb-12 pt-10 text-[0.9rem] leading-relaxed text-muted sm:grid-cols-[1fr_auto_auto] sm:items-start sm:px-8">
        <div className="max-w-prose space-y-3">
          <a
            href="https://stevenboothacupuncture.com.au"
            className="block font-serif text-[1.5rem] leading-tight text-ink no-underline"
          >
            Steven Booth
            <span className="mt-1 block font-sans text-[0.85rem] text-gold underline decoration-1 underline-offset-4">
              stevenboothacupuncture.com.au
            </span>
          </a>
          <p>Steven Booth is a Qualified Acupuncture Practitioner in the Byron Bay region of Australia.</p>
          <p>
            Byron Bay, Australia
            <a href="mailto:sleep@stevenboothacupuncture.com.au" className="flex min-h-[var(--rys-touch)] items-center break-all text-muted">sleep@stevenboothacupuncture.com.au</a>
          </p>
          <p className="flex flex-wrap gap-x-5">
            <Link href="/" className="inline-flex min-h-[var(--rys-touch)] items-center text-muted">The five days</Link>
            <Link href="/log" className="inline-flex min-h-[var(--rys-touch)] items-center text-muted">Sleep log</Link>
            <Link href="/pack/sign-in" className="rys-not-owner inline-flex min-h-[var(--rys-touch)] items-center text-muted">Full Pack sign-in</Link>
            <Link href="/pack" className="rys-owner inline-flex min-h-[var(--rys-touch)] items-center text-muted">Your Full Pack</Link>
          </p>
          <p>
            General education, not medical advice. This companion keeps anything you tick or write on this device only.
            It has no accounts, no advertising and no tracking.
          </p>
        </div>
        {clinic ? (
          <a
            href="https://stevenboothacupuncture.com.au"
            aria-label="Steven Booth Acupuncture website"
            className="relative order-first block h-28 w-28 shrink-0 overflow-hidden rounded-full ring-1 ring-[rgb(var(--rys-ornament))] sm:order-none sm:mt-1 sm:h-36 sm:w-36"
          >
            {/* The source photo is square with the face above centre and a little right; zoom in on head and shoulders. */}
            <Image
              src="/img/clinic.jpg"
              alt=""
              width={600}
              height={600}
              sizes="(min-width: 640px) 270px, 210px"
              className="rys-image absolute max-w-none"
              style={{ width: '185%', height: '185%', left: '-57%', top: '-15%' }}
            />
          </a>
        ) : null}
        <ul className="flex gap-1 sm:flex-col sm:items-end" aria-label="Steven on social media">
          {SOCIAL.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                rel="noreferrer"
                aria-label={s.name}
                className="flex h-[var(--rys-touch)] w-[var(--rys-touch)] items-center justify-center rounded-full text-muted hover:text-ink"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={s.d} fill="currentColor" fillRule="evenodd" /></svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
