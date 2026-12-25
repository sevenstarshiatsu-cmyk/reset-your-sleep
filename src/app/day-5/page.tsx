import type { Metadata } from 'next';
import Link from 'next/link';
import { PageTop, DayHeader, Band, FullPackBand, NextBand, ClaimsBox, type Source } from '@/components/Page';
import { Tier } from '@/components/Tier';
import { NightsCheck } from '@/components/NightsCheck';
import { DAYS } from '@/content/days';

export const metadata: Metadata = { title: 'Keeping the dark' };

const SOURCES: Source[] = [
  {
    for: 'A steady rhythm matters more than the perfect number of hours',
    cite: 'Windred DP, Burns AC, Lane JM, et al. Sleep regularity is a stronger predictor of mortality risk than sleep duration: a prospective cohort study. Sleep 2024;47(1):zsad253. About 60,000 mostly older UK adults wearing wrist trackers: a steady sleep pattern predicted a longer life better than hours slept did. It shows a link, not proof of cause.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10782501/',
  },
];

// The whole reset, one line a day.
const ONE_SCREEN: Record<number, string> = {
  0: 'Phone red after sunset, on its own.',
  1: 'Darker nights, brighter mornings: the one lever.',
  2: 'Ninety minutes of descent. Overhead lights off first.',
  3: 'Outside within an hour of waking, by the sky.',
  4: 'Light first. One thing, for one reason.',
  5: 'Keep the two habits. Read your log.',
};

export default function Day5() {
  return (
    <>
      <PageTop image="night-window" />
      <article>
        <DayHeader day={5} title="Keeping the dark" lede="Five days ago you turned your phone red. If you keep nothing else, keep these two.">
          <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
            <p className="rounded-2xl border border-gold/60 bg-surface px-5 py-5 font-serif text-[1.45rem] leading-snug text-ink">
              Get outside into natural light within an hour of waking.
            </p>
            <p className="rounded-2xl border border-gold/60 bg-surface px-5 py-5 font-serif text-[1.45rem] leading-snug text-ink">
              Let the last hour before bed go genuinely dark.
            </p>
          </div>
          <p className="mt-5 max-w-prose text-muted">A steady rhythm matters more than the perfect number of hours.</p>
          <p className="mt-2"><Tier kind="established" /></p>
        </DayHeader>

        <Band tone="deep" label="dark">
          <div className="mx-auto max-w-prose">
            <h2 id="dark-h" className="text-[2rem]">What we owe the dark</h2>
            <p className="mt-4">
              For all of evolutionary time the body could count on one thing: that the world would go dark, reliably,
              for a third of every rotation, and that in the dark certain quiet work would get done. We made darkness
              optional in the space of a century.
            </p>
            <p className="mt-4">
              Waking at 3am is very often not a fault in you. It is a body doing what it was built to do, in conditions
              it was never built for.
            </p>
          </div>
        </Band>

        <Band tone="plain" id="one-screen" label="screen">
          <h2 id="screen-h" className="text-[2rem]">The reset on one screen</h2>
          <p className="mt-2 max-w-prose text-muted">Screenshot this, or come back to it. Each line opens its day.</p>
          <ol className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {DAYS.map((d) => (
              <li key={d.n} className="bg-canvas">
                <Link href={d.href} className="block h-full px-4 py-2.5 no-underline sm:px-5 sm:py-5">
                  <span className="block text-[0.85rem] text-muted sm:text-[0.9rem]">{d.label}, {d.short}</span>
                  <span className="block font-serif text-[1.15rem] leading-snug text-ink sm:mt-1 sm:text-[1.35rem]">{ONE_SCREEN[d.n]}</span>
                </Link>
              </li>
            ))}
          </ol>
        </Band>

        <Band tone="soft" id="your-log" label="log">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-14">
            <div className="max-w-prose">
              <h2 id="log-h" className="text-[2rem]">Now, the log</h2>
              <p className="mt-4">
                Read your nights back. If the two habits have taken and your nights are settling, keep the log for the
                second week and see what the pattern says. That is the whole job.
              </p>
              <p className="mt-4">
                If your nights are still hard, keep it going. Two weeks tells you far more than five days.
              </p>
              <Link href="/log" className="mt-4 inline-flex min-h-[var(--rys-touch)] items-center text-gold">Open the log</Link>
            </div>
            <div>
              <h3 className="text-[1.5rem]">The same six questions, after two weeks</h3>
              <p className="mt-1 text-[0.95rem] text-muted">Once you have kept the log for two weeks, answer again and see them beside your first answers. No score.</p>
              <div className="mt-6"><NightsCheck which="after" /></div>
            </div>
          </div>
        </Band>

        <FullPackBand />

        <Band tone="plain" label="after">
          <div className="mx-auto max-w-prose text-center">
            <h2 id="after-h" className="text-[2rem]">After the five days</h2>
            <p className="mt-4">
              I will keep writing the Journal, and you will hear from me when there is a new essay. Not often. Or reply
              to any of the emails and tell me how the five days went. I read them.
            </p>
            <p className="mt-8 font-serif text-[1.6rem] italic leading-snug text-ink">
              Honour the dusk. The body knows what to do with the dark. It only needs you to let it fall.
            </p>
            <p className="mt-8 text-[0.9rem] text-muted">
              If your nights are still hard after the two weeks, bring this up with your primary care provider.
            </p>
          </div>
        </Band>

        <ClaimsBox sources={SOURCES} kinds={['established']} safety={false} />

        <NextBand next={{ href: '/', label: 'Back to all five days' }} />
      </article>
    </>
  );
}
