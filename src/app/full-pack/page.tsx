import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Band } from '@/components/Page';
import { NightSky } from '@/components/NightSky';
import { CLINIC_URL, FULL_PACK_CHECKOUT_URL } from '@/content/links';
import { hasImage } from '@/lib/files';

export const metadata: Metadata = {
  title: 'The Full Pack',
  description: 'What the free five-day reset covers, and what the Full Pack adds. $29 AUD, one payment.',
};

const ROWS: { what: string; free: string; pack: string }[] = [
  { what: 'What it is for', free: 'Settling your light and your evenings', pack: 'Understanding your own nights, and trying a few changes with care' },
  { what: 'Reading', free: 'Six pages, Day 0 to Day 5', pack: '“Why 3am?”; “Sleep Hygiene and Behavioural Strategies”; “Sleep, Answered”; a plain guide to supplements and their evidence; and when to get help' },
  { what: 'Listening', free: 'The wind-down, spoken, and the six-minute re-settle', pack: 'The full Sleep Induction Meditation, Settling the Body for Sleep, and Embrace the Sun, spoken' },
  { what: 'Tools', free: 'Sleep log, morning light timer, night screen', pack: 'Fortnight planner, thirty-day tracker, and the 3am card' },
  { what: 'The organ clock', free: 'Live on Day 1', pack: 'How to read it beside your log, with a poster and a phone wallpaper' },
  { what: 'Emails', free: 'Six, over five days', pack: 'A welcome, then one a week for the month after' },
  { what: 'From me', free: 'Reply to any email. I read them.', pack: 'The option of a sleep questionnaire, which I read myself, and of a twenty-minute sleep review by video ($180 AUD)' },
];

/** The public page for the pack: what is free, what is added, and the way in. */
export default function FullPackPage() {
  const buy = (
    <>
      <div className="rys-not-owner">
        {FULL_PACK_CHECKOUT_URL ? (
          <a href={FULL_PACK_CHECKOUT_URL} className="rys-gold inline-flex min-h-[3.25rem] items-center justify-center rounded-full px-8 text-[1.05rem] font-medium no-underline">
            Get the Full Pack, $29 AUD
          </a>
        ) : (
          <p className="inline-block rounded-2xl border border-dashed border-line px-5 py-4 text-muted">The button to buy the Full Pack, $29 AUD, goes here.</p>
        )}
        <p className="mt-2">
          <Link href="/pack/sign-in" className="inline-flex min-h-[var(--rys-touch)] items-center text-gold">Already have it? Sign in</Link>
        </p>
      </div>
      <Link href="/pack" className="rys-owner inline-flex min-h-[3.25rem] items-center justify-center rounded-full border border-gold bg-surface px-8 text-[1.05rem] text-ink no-underline">
        You have it. Open your Full Pack
      </Link>
    </>
  );

  return (
    <>
    <article className="rys-frames">
      <header className="rys-mast">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 pb-10 pt-6 sm:px-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:pb-14 md:pt-10">
          <div className="min-w-0">
            <p className="text-[0.95rem] text-gold">The Full Pack</p>
            <h1 className="mt-2 max-w-[14ch] text-[2.75rem] sm:text-[3.75rem]">For the nights after the reset</h1>
            <p className="mt-4 max-w-prose font-serif text-[1.4rem] italic leading-snug text-muted sm:text-[1.55rem]">
              The free reset gives you the two habits that carry most of the weight. The Full Pack is the rest of what I
              give people in clinic when they want to understand their own nights.
            </p>
            <div className="mt-7">{buy}</div>
            <p className="mt-3 text-[0.8rem] tracking-wide text-muted">
              With <a href={CLINIC_URL} className="text-gold">Steven Allan Booth</a>, Byron Bay, Australia
            </p>
          </div>
          {hasImage('full-pack') ? (
            <Image src="/img/full-pack.jpg" alt="" width={1800} height={1350} priority sizes="(min-width: 768px) 400px, 1px" className="rys-image hidden aspect-[4/3] w-full rounded-2xl object-cover md:block" />
          ) : null}
        </div>
      </header>

      <Band tone="plain" id="compare" label="compare">
        <h2 id="compare-h" className="text-[2rem] lg:text-[2.4rem]">What is free, and what is added</h2>
        <p className="mt-3 max-w-prose text-muted">The five-day reset is complete on its own, and it stays free.</p>
        {/* Below 768px each row becomes a heading with its two answers under it; the roles keep it a table for screen readers. */}
        <table role="table" className="mt-8 block w-full border-collapse text-left md:table">
          <thead role="rowgroup" className="block md:table-header-group">
            <tr role="row" className="grid grid-cols-2 md:table-row">
              <th role="columnheader" scope="col" className="sr-only md:not-sr-only md:w-44"><span className="sr-only">Part</span></th>
              <th role="columnheader" scope="col" className="px-3 pb-3 align-bottom font-normal md:px-5">
                <span className="block font-serif text-[1.4rem] leading-tight text-ink md:text-[1.6rem]">The five-day reset</span>
                <span className="text-[0.9rem] text-muted">Free, by email</span>
              </th>
              <th role="columnheader" scope="col" className="rys-cell rounded-t-2xl px-3 pb-3 pt-4 align-bottom font-normal md:px-5">
                <span className="block font-serif text-[1.4rem] leading-tight text-ink md:text-[1.6rem]">The Full Pack</span>
                <span className="text-[0.9rem] text-gold">$29 AUD, one payment</span>
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup" className="block md:table-row-group">
            {ROWS.map((r) => (
              <tr key={r.what} role="row" className="grid grid-cols-2 md:table-row">
                <th role="rowheader" scope="row" className="col-span-2 border-t border-line bg-surface px-3 py-2 text-[0.9rem] font-semibold text-muted md:bg-transparent md:px-0 md:py-4 md:align-top md:font-normal">{r.what}</th>
                <td role="cell" className="px-3 py-3 align-top text-[0.95rem] md:border-t md:border-line md:px-5 md:py-4">{r.free}</td>
                <td role="cell" className="rys-cell px-3 py-3 align-top text-[0.95rem] md:border-t md:border-line md:px-5 md:py-4">{r.pack}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Band>

      <Band tone="soft" id="who" label="who">
        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div className="max-w-prose">
            <h2 id="who-h" className="text-[2rem]">Who it is for</h2>
            <p className="mt-4">
              Anyone who has done the reset, or simply wants the full picture, and is willing to try a few changes and
              watch what happens. It is general education about sleep, written for people who want the reasoning as well
              as the instructions.
            </p>
            <p className="mt-4">
              It is not a diagnosis and does not replace your own doctor. If your sleep trouble is sudden or severe, or
              comes with other symptoms that worry you, bring this up with your primary care provider first.
            </p>
          </div>
          <div className="max-w-prose">
            <h2 className="text-[2rem]">How it works</h2>
            <p className="mt-4">
              One payment. Everything opens in your browser on phone, tablet or computer. You sign in with a link sent
              to the email you bought with, so there is no password. What you tick or write stays on your own device.
            </p>
            <p className="mt-4">
              If the Full Pack is not what you hoped for, email me within 30 days and I will refund you in full.
            </p>
          </div>
        </div>
      </Band>

      <section aria-label="Get the Full Pack" className="rys-mast">
        <div className="mx-auto max-w-5xl px-5 pb-4 pt-10 text-center sm:px-8">
          {buy}
          <p className="mt-6">
            <Link href="/" className="inline-flex min-h-[var(--rys-touch)] items-center text-muted">Back to the free five-day reset</Link>
          </p>
        </div>
      </section>
    </article>
    <NightSky />
    </>
  );
}
