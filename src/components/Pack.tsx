import Link from 'next/link';
import type React from 'react';
import Image from 'next/image';
import { PackMark } from './PackMark';
import { Band } from './Page';
import { CLINIC_URL } from '@/content/links';
import { hasImage } from '@/lib/files';

/**
 * The opening band of a pack page. The dark band and gold rule are what tell
 * the paid pages from the free ones, in every light mode. `adds` says in one
 * line how the piece differs from the free reset.
 */
export function PackHeader({ title, lede, when, image, adds, home, children }: { title: string; lede: React.ReactNode; when?: string; image: string; adds?: React.ReactNode; home?: boolean; children?: React.ReactNode }) {
  return (
    <>
      <PackMark title={home ? undefined : title} />
      <header className="rys-mast">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 pb-8 pt-3 sm:px-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:pb-12 md:pt-6">
          <div className="min-w-0">
            <nav aria-label="The Full Pack" className="flex flex-wrap items-center justify-between gap-x-4 text-[0.95rem]">
              <span className="text-gold">The Full Pack{when ? <span className="text-muted">{` · ${when}`}</span> : null}</span>
              {home ? (
                <Link href="/" className="inline-flex min-h-[var(--rys-touch)] items-center text-muted">The free reset</Link>
              ) : (
                <Link href="/pack" className="inline-flex min-h-[var(--rys-touch)] items-center text-gold">All pieces</Link>
              )}
            </nav>
            <h1 className="mt-2 max-w-[16ch] text-[2.75rem] sm:text-[3.75rem]">{title}</h1>
            <p className="mt-4 max-w-prose font-serif text-[1.4rem] italic leading-snug text-muted sm:text-[1.55rem]">{lede}</p>
            <p className="mt-5 text-[0.8rem] tracking-wide text-muted">
              With <a href={CLINIC_URL} className="text-gold">Steven Allan Booth</a>, Byron Bay, Australia
            </p>
          </div>
          {hasImage(image) ? (
            <Image src={`/img/${image}.jpg`} alt="" width={1024} height={688} sizes="(min-width: 768px) 400px, 1px" className="rys-image hidden aspect-[4/3] w-full rounded-2xl object-cover md:block" />
          ) : null}
        </div>
      </header>
      {adds || children ? (
        <div className="mx-auto max-w-5xl px-5 pb-12 pt-6 sm:px-8 sm:pt-8">
          {adds ? <p className="max-w-prose text-[0.95rem] text-muted">{adds}</p> : null}
          {children}
        </div>
      ) : null}
    </>
  );
}

/** A framed aside: the short version, a caution, a thing people get wrong. */
export function Box({ title, children, tone = 'gold' }: { title: string; children: React.ReactNode; tone?: 'gold' | 'line' }) {
  return (
    <aside className={`max-w-2xl rounded-2xl border bg-surface px-5 py-5 sm:px-7 ${tone === 'gold' ? 'border-gold/60' : 'border-line'}`}>
      <p className="font-serif text-[1.5rem] leading-tight text-ink">{title}</p>
      <div className="mt-3 space-y-3">{children}</div>
    </aside>
  );
}

/** A plain bulleted list with the brand's small gold mark. */
export function Points({ items, className = '' }: { items: React.ReactNode[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="grid grid-cols-[0.9rem_minmax(0,1fr)] gap-2">
          <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 rounded-full bg-[rgb(var(--rys-ornament))]" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** "How firm is the ground": each explanation beside where its evidence sits. */
export function Ground({ rows }: { rows: { what: string; where: string }[] }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
      {rows.map((r) => (
        <div key={r.what} className="bg-canvas px-5 py-4">
          <dt className="font-serif text-[1.25rem] leading-snug text-ink">{r.what}</dt>
          <dd className="mt-1 text-[0.95rem] text-muted">{r.where}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A section that opens on a tap, for long pages read in pieces. */
export function Fold({ title, hint, children, open }: { title: React.ReactNode; hint?: React.ReactNode; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group rounded-2xl border border-line bg-canvas">
      <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block font-serif text-[1.4rem] leading-snug text-ink">{title}</span>
          {hint ? <span className="mt-0.5 block text-[0.9rem] text-muted">{hint}</span> : null}
        </span>
        <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true" className="shrink-0 text-muted transition-transform group-open:rotate-180 motion-reduce:transition-none">
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="space-y-3 px-5 pb-5">{children}</div>
    </details>
  );
}

/** The general-education line that closes every piece of the pack. */
export function PackFoot() {
  return (
    <p className="mx-auto max-w-5xl px-5 pb-4 text-[0.85rem] text-muted sm:px-8">
      This is general education, not individual medical advice, and it sits alongside the care of your own doctor, not
      in place of it. Please do not start, stop or change any prescribed medication, including sleep medication,
      without your prescriber.
    </p>
  );
}

/** Next piece in the suggested order, and the way back to the pack. */
export function PackNext({ next }: { next?: { href: string; label: string } }) {
  return (
    <Band tone="plain" id="next" label="next">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-2 text-center">
        <h2 id="next-h" className="sr-only">Where next</h2>
        {next ? (
          <Link href={next.href} className="rys-primary inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-full bg-ink px-8 text-[1.05rem] text-canvas no-underline sm:w-auto">
            {next.label}
          </Link>
        ) : null}
        <Link href="/pack" className="inline-flex min-h-[var(--rys-touch)] items-center justify-center px-3 text-muted">
          Back to the Full Pack
        </Link>
      </div>
    </Band>
  );
}
