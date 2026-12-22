import Link from 'next/link';
import type React from 'react';
import { Opener } from './Opener';
import { Band } from './Page';
import { CLINIC_URL } from '@/content/links';

/** The opener photograph and byline for a page of the Full Pack. */
export function PackTop({ image }: { image: string }) {
  return (
    <>
      <Opener slug={image} />
      <div className="mx-auto flex max-w-5xl flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-5 py-2 sm:px-8">
        <p className="text-[0.8rem] tracking-wide text-muted">
          With{' '}
          <a href={CLINIC_URL} className="text-gold">Steven Allan Booth, Qualified Acupuncture Practitioner</a>
          , Byron Bay, Australia
        </p>
        <p className="text-[0.85rem] text-muted">Reset Your Sleep: the Full Pack</p>
      </div>
    </>
  );
}

/** Title block for a pack page: back link, when to read it, title, italic lede. */
export function PackHeader({ title, lede, when, home, children }: { title: string; lede: React.ReactNode; when?: string; home?: boolean; children?: React.ReactNode }) {
  return (
    <header className="mx-auto max-w-5xl px-5 pt-8 sm:px-8 sm:pt-12">
      <nav aria-label="The Full Pack" className="flex flex-wrap items-center justify-between gap-x-4 text-[0.95rem]">
        {home ? (
          <Link href="/" className="inline-flex min-h-[var(--rys-touch)] items-center text-muted">The free reset</Link>
        ) : (
          <Link href="/pack" className="inline-flex min-h-[var(--rys-touch)] items-center text-muted">The Full Pack</Link>
        )}
        {when ? <span className="text-muted">{when}</span> : null}
      </nav>
      <h1 className="mt-1 max-w-[16ch] text-[2.9rem] sm:text-[4.25rem]">{title}</h1>
      <p className="mt-5 max-w-prose font-serif text-[1.45rem] italic leading-snug text-muted sm:text-[1.6rem]">{lede}</p>
      {children}
    </header>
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
