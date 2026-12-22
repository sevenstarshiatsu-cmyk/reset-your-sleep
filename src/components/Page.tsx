import Link from 'next/link';
import Image from 'next/image';
import type React from 'react';
import { Opener } from './Opener';
import { DayStrip } from './DayStrip';
import { ShareButton } from './ShareButton';
import { TierLegend, type TierKind } from './Tier';
import { DAYS } from '@/content/days';
import { SIGNUP_URL, FULL_PACK_URL, CLINIC_URL } from '@/content/links';
import { hasImage } from '@/lib/files';

/** The opener photograph plus the thin byline strip that hugs it. */
export function PageTop({ image }: { image: string }) {
  return (
    <>
      <Opener slug={image} />
      <div className="mx-auto flex max-w-5xl flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-5 py-2 sm:px-8">
        <p className="text-[0.8rem] tracking-wide text-muted">
          With{' '}
          <a href={CLINIC_URL} className="text-gold">Steven Allan Booth</a>
          , Byron Bay, Australia
        </p>
        <p className="rys-owner text-[0.85rem]"><Link href="/pack" className="text-gold">Back to your Full Pack</Link></p>
        <p className="rys-newcomer text-[0.85rem] text-muted">
          Sent this by a friend? <a href={SIGNUP_URL} className="text-gold">The full reset is free: five days, six emails.</a>
        </p>
      </div>
    </>
  );
}

/** Title block for a day page: the day strip, title, italic lede. */
export function DayHeader({ day, label, title, lede, children }: { day?: number; label?: string; title: string; lede: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="mx-auto max-w-5xl px-5 pt-8 sm:px-8 sm:pt-12">
      <DayStrip day={day} label={label} />
      <h1 className="mt-6 max-w-[15ch] text-[2.9rem] sm:text-[4.25rem]">{title}</h1>
      <p className="mt-5 max-w-prose font-serif text-[1.45rem] italic leading-snug text-muted sm:text-[1.6rem]">{lede}</p>
      {children}
    </header>
  );
}

/** A full-width band, so each part of the page sits in its own light. */
export function Band({ tone, children, id, label }: { tone: 'plain' | 'soft' | 'deep'; children: React.ReactNode; id?: string; label: string }) {
  const bg = {
    plain: '',
    soft: 'bg-surface border-y border-line',
    deep: 'bg-[rgb(var(--rys-ornament)/0.16)]',
  }[tone];
  return (
    <section id={id} aria-labelledby={`${label}-h`} className={`scroll-mt-4 ${bg}`}>
      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">{children}</div>
    </section>
  );
}

/** "Do this tonight": the one action a page asks for. */
export function TonightCard({ children, title = 'Do this tonight' }: { children: React.ReactNode; title?: string }) {
  return (
    <aside className="mt-10 max-w-2xl rounded-2xl border border-gold/60 bg-surface px-5 py-5 sm:px-7">
      <p className="font-serif text-[1.5rem] leading-tight text-ink">{title}</p>
      <div className="mt-2">{children}</div>
    </aside>
  );
}

/** A margin note for the older map. Sits beside the text on wide screens, inline on phones. */
export function OlderMap({ children }: { children: React.ReactNode }) {
  return (
    <aside className="mt-6 border-l-2 border-gold/70 pl-4 font-serif text-[1.15rem] italic leading-snug text-muted lg:mt-1">
      {children}
    </aside>
  );
}

/** Where a recording will go, with what it is and how long it runs. */
export function MediaSlot({ kind, title, length, when, id }: { kind: 'video' | 'audio'; title: string; length: string; when: string; id?: string }) {
  return (
    <div id={id} className="scroll-mt-4 rounded-2xl border border-dashed border-line px-4 py-4">
      <span className="flex items-center gap-3">
        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-muted">
          {kind === 'video' ? (
            <svg width="14" height="14" viewBox="0 0 20 20"><path d="M6 4 L16 10 L6 16 Z" fill="currentColor" /></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 20 20"><path d="M3 8h3l4-3v10l-4-3H3zM13 7c1.5 1.5 1.5 4.5 0 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          )}
        </span>
        <span className="min-w-0">
          <span className="block font-serif text-[1.3rem] leading-tight text-ink">{title}</span>
          <span className="block text-[0.9rem] text-muted">
            {kind === 'video' ? 'Video' : 'Audio'}, {length}. {when}
          </span>
        </span>
      </span>
    </div>
  );
}

/** A privacy-enhanced YouTube embed: no cookies until the reader presses play. */
export function Video({ id, title }: { id: string; title: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
        title={title}
        loading="lazy"
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
        className="block aspect-video w-full"
      />
    </div>
  );
}

export type Source = { for: string; cite: string; href: string };

/** Claims and References: closed by default, with a clear Show button. */
export function ClaimsBox({ sources, kinds, safety = true }: { sources: Source[]; kinds: TierKind[]; safety?: boolean }) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8" aria-labelledby="claims-h">
      <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-surface px-5 py-5 sm:px-7">
        <h2 id="claims-h" className="text-[1.8rem]">Claims and References</h2>
        <details className="group mt-1">
          <summary className="flex min-h-[var(--rys-touch)] cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <span className="text-muted">How sure is each line, and the sources</span>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-ink px-4 py-1.5 text-[0.95rem] text-ink">
              <span className="group-open:hidden">Show</span>
              <span className="hidden group-open:inline">Hide</span>
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none">
                <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </summary>
          <div className="pb-2 pt-4">
            <p className="max-w-prose text-[0.95rem] text-muted">
              Every claim carries one of these marks, so you know which ground you are standing on.
            </p>
            <div className="mt-5"><TierLegend kinds={kinds} /></div>
            <h3 className="mt-8 text-[1.25rem]">Sources checked for this page</h3>
            <ol className="mt-3 space-y-3 text-[0.9rem] leading-snug text-muted">
              {sources.map((s) => (
                <li key={s.href + s.for}>
                  <span className="text-ink">{s.for}.</span> {s.cite}{' '}
                  <a href={s.href} className="text-gold" rel="noreferrer">Read it</a>
                </li>
              ))}
            </ol>
            {safety ? (
              <p className="mt-6 max-w-prose text-[0.9rem] text-muted">
                If sleep stays hard for weeks, or something here does not suit your health, bring this up with your
                primary care provider.
              </p>
            ) : null}
          </div>
        </details>
      </div>
    </section>
  );
}

/** The Full Pack, offered once a reader has had real value. Owners see the way back in instead. */
export function FullPackBand() {
  return (
    <section id="full-pack" aria-labelledby="pack-h" className="rys-mast scroll-mt-4">
      <div className="mx-auto grid max-w-5xl items-center gap-8 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-12">
        {hasImage('full-pack') ? (
          <Image src="/img/full-pack.jpg" alt="" width={1800} height={1350} sizes="(min-width: 768px) 460px, 100vw" className="rys-image block aspect-[4/3] h-auto w-full rounded-2xl object-cover" />
        ) : null}
        <div>
          <p className="text-[0.95rem] text-gold">The Full Pack</p>
          <h2 id="pack-h" className="mt-1 text-[2rem]">For the nights after the reset</h2>
          <p className="mt-3 max-w-prose">
            The reset settles your light and your evenings. The Full Pack is for understanding your own nights: the
            full sleep meditation in Steven&rsquo;s voice, the longer read on why 3am wakes people, the practical
            strategies, straight answers to the questions he is asked most, and the organ clock.
          </p>
          <Link href={FULL_PACK_URL} className="rys-not-owner mt-6 inline-flex min-h-[3rem] items-center justify-center rounded-full border border-gold px-6 text-ink no-underline">
            See what is inside, $29 AUD
          </Link>
          <Link href="/pack" className="rys-owner mt-6 inline-flex min-h-[3rem] items-center justify-center rounded-full border border-gold px-6 text-ink no-underline">
            Open your Full Pack
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Next step, back to the hub, and send to a friend. */
export function NextBand({ day, next, home }: { day?: number; next?: { href: string; label: string }; home?: boolean }) {
  const following = next ?? (day !== undefined && day < 5 ? { href: DAYS[day + 1].href, label: `Next: ${DAYS[day + 1].label}, ${DAYS[day + 1].short}` } : undefined);
  const previous = day !== undefined && day > 0 ? DAYS[day - 1] : undefined;
  return (
    <Band tone="plain" id="next" label="next">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-2 text-center">
        <h2 id="next-h" className="sr-only">Where next</h2>
        {following ? (
          <Link
            href={following.href}
            className="rys-primary inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-full bg-ink px-8 text-[1.05rem] text-canvas no-underline sm:w-auto"
          >
            {following.label}
          </Link>
        ) : null}
        <div className="flex flex-wrap justify-center gap-x-2">
          {previous ? (
            <Link href={previous.href} className="inline-flex min-h-[var(--rys-touch)] items-center justify-center px-3 text-muted">
              Back to {previous.label}
            </Link>
          ) : null}
          {following?.href !== '/' && !home ? (
            <Link href="/" className="inline-flex min-h-[var(--rys-touch)] items-center justify-center px-3 text-muted">
              All five days
            </Link>
          ) : null}
        </div>
        <div className="mt-8 w-full max-w-md"><DayStrip day={day} label="Any day, one tap" /></div>
        <p className="mt-8 text-muted">Know someone who needs to reset their sleep?</p>
        <ShareButton />
      </div>
    </Band>
  );
}

/** A heading plus the evidence mark, for reading sections. */
export function SectionHead({ id, children, tiers }: { id: string; children: React.ReactNode; tiers?: React.ReactNode }) {
  return (
    <>
      <h2 id={id} className="text-[2rem] lg:text-[2.4rem]">{children}</h2>
      {tiers ? <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">{tiers}</p> : null}
    </>
  );
}
