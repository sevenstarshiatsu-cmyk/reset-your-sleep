import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { DescentDiagram } from '@/components/DescentDiagram';
import { WindDownChecklist, type WindDownStep } from '@/components/WindDownChecklist';
import { Tier, TierLegend } from '@/components/Tier';
import type React from "react";
import { Opener } from '@/components/Opener';
import { TonightLine } from '@/components/TonightLine';
import { LightPair } from '@/components/LightPair';
import { IconGetUp, IconLowLight, IconClockAway, IconCalm, IconDecline } from '@/components/WakeIcons';
import { existsSync } from 'node:fs';
import path from 'node:path';

export const metadata: Metadata = { title: 'The evening wind-down' };

const STEPS: WindDownStep[] = [
  {
    id: 'overhead',
    minutesBefore: 90,
    whenLabel: '90 minutes before',
    action: 'Overhead lights off. Low, warm lamps only, or switch to a gentle red light or beeswax candlelight.',
    why: 'The cells in your eye that set the body clock appear to be concentrated in the lower part of the retina, the part that looks up. Ceiling light may have the most direct line to your clock.',
    tier: 'established',
  },
  {
    id: 'loops',
    minutesBefore: 90,
    whenLabel: '90 minutes before',
    action: 'Stop work and email, if you haven’t already. Close the day’s open loops.',
    why: 'Late problem-solving loads the queue that runs at 3am.',
    tier: 'observation',
  },
  {
    id: 'screens',
    minutesBefore: 60,
    whenLabel: '60 minutes before',
    action: 'Screens down, or red. If the sunset automation is set, the phone is already red.',
    why: 'The eye’s chronoreceptors are most sensitive to blue light around 480 nanometres, so a bright screen reads as noon. And the scroll keeps the mind switched on.',
    tier: 'established',
  },
  {
    id: 'routine',
    minutesBefore: 60,
    whenLabel: '60 minutes before',
    action: 'Your evening supplements, if you take any, and your self-care routine.',
    why: 'The same small routine at the same time each night becomes a cue in itself. The body learns the sequence that ends in sleep.',
    tier: 'observation',
  },
  {
    id: 'cool',
    minutesBefore: 60,
    whenLabel: '60 minutes before',
    action: 'Cool the bedroom: cool, dark, quiet.',
    why: 'Core temperature is meant to fall around now, and sleep comes most easily as it does. A warm room works against it.',
    tier: 'established',
  },
  {
    id: 'dull',
    minutesBefore: 30,
    whenLabel: '30 minutes before',
    action: 'Something dull and analogue: a paper book, a gratitude journal and a few reflections to pack up the day, a warm shower or hot foot soak, slow stretching.',
    why: 'Boredom is the on-ramp to sleep. Stimulation is the off-ramp.',
    tier: 'observation',
  },
  {
    id: 'breath',
    minutesBefore: 0,
    whenLabel: 'In bed',
    action: 'Lengthen the exhale and turn the senses inwards: in for four, out for six to eight, for a few minutes. Or play the six-minute re-settle.',
    why: 'A long out-breath seems to shift the nervous system off watch. It is also something to do with a busy mind that is not thinking.',
    tier: 'synthesis',
  },
  {
    id: 'dark',
    minutesBefore: null,
    whenLabel: 'All night',
    action: 'Windows completely blacked out, standby lights covered, phone on flight mode and far from reach.',
    why: 'Darkness is the signal the clock has counted on for the whole of human history. It cannot read a dark that is only mostly dark.',
    tier: 'established',
  },
];

const SOURCES = [
  {
    cite: 'Glickman G, Hanifin JP, Rollag MD, et al. Inferior retinal light exposure is more effective than superior retinal exposure in suppressing melatonin in humans. Journal of Biological Rhythms 2003;18(1):71–79.',
    href: 'https://journals.sagepub.com/doi/abs/10.1177/0748730402239678',
    for: 'Light from above',
  },
  {
    cite: 'Lucas RJ, Peirson SN, Berson DM, et al. Measuring and using light in the melanopsin age. Trends in Neurosciences 2014;37(1):1–9.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4699304/',
    for: 'The 480 nanometre sensor',
  },
  {
    cite: 'Okamoto-Mizuno K, Mizuno K. Effects of thermal environment on sleep and circadian rhythm. Journal of Physiological Anthropology 2012;31:14.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3427038/',
    for: 'A cool room',
  },
  {
    cite: 'Edinger JD, Arnedt JT, Bertisch SM, et al. Behavioral and psychological treatments for chronic insomnia disorder in adults: an American Academy of Sleep Medicine clinical practice guideline. Journal of Clinical Sleep Medicine 2021;17(2):255–262.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7853203/',
    for: 'Getting up when you cannot sleep',
  },
];

const hasImage = (slug: string) => existsSync(path.join(process.cwd(), 'public', 'img', `${slug}.png`));

const WAKE: { icon: React.ReactNode; title: string; text: React.ReactNode; extra?: React.ReactNode; tier?: 'established' | 'observation' }[] = [
  {
    icon: <IconGetUp />,
    title: 'Don’t fight it lying there',
    text: 'Awake and not drifting off after twenty minutes or so? Get up. Lying awake rehearses the habit that bed is for thinking. Back to bed when you feel sleepy.',
    tier: 'established',
  },
  {
    icon: <IconLowLight />,
    title: 'Keep the light warm and low',
    text: 'A dull book in another room, no overhead lights, no bathroom floodlight.',
  },
  {
    icon: <IconClockAway />,
    title: 'Stop checking the clock',
    text: 'Turn it away. Knowing the time only adds arithmetic and dread.',
    extra: <>Do <strong className="font-semibold">not</strong> give in to the temptation to touch your phone!</>,
  },
  {
    icon: <IconCalm />,
    title: 'Take the drama out',
    text: '“I’m awake, my sleep is lighter now, I’ll be sleepy again shortly” is true, and it keeps the wake small.',
  },
  {
    icon: <IconDecline />,
    title: 'Decline the invitation to think',
    text: 'The brain has learned that 3am is productive. Declining the meeting, night after night, is how the booking eventually lapses.',
    tier: 'observation',
  },
];

/** A full-width band, so each part of the page sits in its own light. */
function Band({ tone, children, id, label }: { tone: 'plain' | 'soft' | 'deep'; children: React.ReactNode; id?: string; label: string }) {
  const bg = {
    plain: '',
    soft: 'bg-surface border-y border-line',
    deep: 'bg-[rgb(var(--rys-ornament)/0.16)]',
  }[tone];
  return (
    <section id={id} aria-labelledby={`${id ?? label}-h`} className={`scroll-mt-4 ${bg}`}>
      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">{children}</div>
    </section>
  );
}

function AudioSlot({ title, length, when }: { title: string; length: string; when: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-dashed border-line bg-canvas px-4 py-4">
      <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-muted">
        <svg width="18" height="18" viewBox="0 0 20 20"><path d="M6 4 L16 10 L6 16 Z" fill="currentColor" /></svg>
      </span>
      <span className="min-w-0">
        <span className="block font-serif text-[1.3rem] leading-tight text-ink">{title}</span>
        <span className="block text-[0.9rem] text-muted">{length}. {when}</span>
      </span>
    </div>
  );
}

export default function WindDownPage() {
  return (
    <>
      <Opener slug="lamp-bedroom" />
      <div className="mx-auto max-w-5xl border-b border-line px-5 py-2 sm:px-8">
        <p className="text-[0.8rem] tracking-wide text-muted">
          With Steven Booth, Qualified Acupuncture Practitioner, Byron Bay region
        </p>
      </div>

      <article>
        <header className="mx-auto max-w-5xl px-5 pt-8 sm:px-8 sm:pt-12">
          <nav aria-label="The reset" className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[0.95rem]">
            <Link href="/" className="text-muted">All five days</Link>
            <span className="text-muted">Day 2 of 5</span>
          </nav>
          <h1 className="mt-3 max-w-[14ch] text-[2.9rem] sm:text-[4.25rem]">The evening wind-down</h1>
          <p className="mt-5 max-w-prose font-serif text-[1.45rem] italic leading-snug text-muted sm:text-[1.6rem]">
            Falling asleep is not a switch. It is a descent, and it starts about ninety minutes before bed.
          </p>
          <TonightLine />
          <DescentDiagram />
        </header>

        <Band tone="plain" id="tonight" label="tonight">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-14">
            <div className="lg:sticky lg:top-8 lg:self-start">
              <h2 id="tonight-h" className="text-[2rem] lg:text-[2.5rem]">Tonight&rsquo;s wind-down</h2>
              <p className="mt-2 max-w-prose text-muted">
                Set your usual bedtime and the times fill themselves in. Tick each step as you go and it folds away, so
                the evening closes behind you. The list is a reminder, not a score.
              </p>
            </div>
            <WindDownChecklist steps={STEPS} />
          </div>
        </Band>

        <Band tone="soft" label="levers">
          <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-14">
            <div className="max-w-prose">
              <h2 id="levers-h" className="text-[2rem]">If you do nothing else</h2>
              <p className="mt-3 font-serif text-[1.45rem] leading-snug text-ink">Two light levers matter most.</p>
              <p className="mt-3">
                Get outside into natural light within an hour of waking. And let the last hour before bed go warm, dim
                and screen-free, overhead lights off first.
              </p>
              <p className="mt-3 text-muted">
                The morning dose, for the other end of the day: about five minutes under clear sky, ten to twenty under
                cloud, twenty to thirty in heavy grey or rain. Outdoors, not through glass. Morning light is
                tomorrow&rsquo;s page.
              </p>
            </div>
            <LightPair evening="lamp-bedroom" morning="ocean-sunrise" />
          </div>
        </Band>

        <Band tone="deep" id="wake" label="wake">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
            <h2 id="wake-h" className="text-[2rem] lg:text-[2.5rem]">If you wake in the night</h2>
            <ul className="space-y-8">
              {WAKE.map((w) => (
                <li key={w.title} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-5">
                  <span className="pt-1 text-[rgb(var(--rys-ornament))]">{w.icon}</span>
                  <div className="max-w-prose">
                    <h3 className="text-[1.4rem]">{w.title}</h3>
                    <p className="mt-1">{w.text}</p>
                    {w.extra ? <p className="mt-2">{w.extra}</p> : null}
                    {w.tier ? <p className="mt-2"><Tier kind={w.tier} /></p> : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Band>

        <Band tone="plain" id="day-2-extras" label="also">
          <div className="mx-auto max-w-2xl">
            <h2 id="also-h" className="text-center text-[2rem]">Also on Day 2</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <AudioSlot title="The six-minute re-settle" length="About 6 minutes, in Steven’s voice" when="For bedtime, or for when you wake. Recording in January." />
              <div className="rounded-2xl border border-line bg-surface px-4 py-4">
                <span className="block font-serif text-[1.3rem] leading-tight text-ink">The two-week sleep log</span>
                <span className="mt-1 block text-[0.95rem] text-muted">
                  One short entry a night, kept on this device. Start it tonight; on Day 5 you&rsquo;ll see what to do with it.
                </span>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center gap-2">
              <Link
                href="/#day-3"
                className="rys-primary inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-full bg-ink px-8 text-[1.05rem] text-canvas no-underline sm:w-auto"
              >
                Next: Day 3, morning light
              </Link>
              <Link href="/" className="inline-flex min-h-[var(--rys-touch)] items-center justify-center px-4 text-muted">
                Back to all five days
              </Link>
            </div>
          </div>
        </Band>

        <Band tone="soft" id="full-pack" label="pack">
          <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-12">
            {hasImage('full-pack') ? (
              <Image src="/img/full-pack.png" alt="" width={2336} height={1752} sizes="(min-width: 768px) 460px, 100vw" className="rys-image block aspect-[4/3] h-auto w-full rounded-2xl object-cover" />
            ) : null}
            <div>
              <h2 id="pack-h" className="text-[1.9rem]">For the nights after the reset</h2>
              <p className="mt-3 max-w-prose">
                The Full Pack is the rest of what Steven gives people in clinic: the full sleep meditation in his voice,
                the longer read on why 3am wakes people, the practical strategies, straight answers to the questions he
                is asked most, and the organ clock.
              </p>
              <Link
                href="/#extra"
                className="mt-6 inline-flex min-h-[var(--rys-touch)] items-center justify-center rounded-full border border-ink px-6 text-ink no-underline"
              >
                See the Full Pack, $29 AUD
              </Link>
            </div>
          </div>
        </Band>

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
                <div className="mt-5"><TierLegend kinds={['established', 'observation', 'synthesis']} /></div>

                <h3 className="mt-8 text-[1.25rem]">Sources checked for this page</h3>
                <ol className="mt-3 space-y-3 text-[0.9rem] leading-snug text-muted">
                  {SOURCES.map((s) => (
                    <li key={s.href}>
                      <span className="text-ink">{s.for}.</span> {s.cite}{' '}
                      <a href={s.href} className="text-gold" rel="noreferrer">Read it</a>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 max-w-prose text-[0.9rem] text-muted">
                  If sleep stays hard for weeks, or something here does not suit your health, bring this up with your
                  primary care provider.
                </p>
              </div>
            </details>
          </div>
        </section>
      </article>
    </>
  );
}
