import type { Metadata } from 'next';
import Link from 'next/link';
import { DescentDiagram } from '@/components/DescentDiagram';
import { WindDownChecklist } from '@/components/WindDownChecklist';
import { NightBar } from '@/components/NightBar';
import { AudioPlayer } from '@/components/AudioPlayer';
import { Tier } from '@/components/Tier';
import { hasAudio } from '@/lib/files';
import type React from "react";
import { PageTop, Band, MediaSlot, FullPackBand, NextBand, ClaimsBox } from '@/components/Page';
import { TonightLine } from '@/components/TonightLine';
import { LightPair } from '@/components/LightPair';
import { Box } from '@/components/Pack';
import { WAKE } from '@/content/wake';
import { src } from '@/content/sources';
import { ESSAY_010_URL } from '@/content/links';

export const metadata: Metadata = { title: 'The evening wind-down' };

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
  src('glycogen', 'The liver’s fuel store falls overnight'),
  src('honeyTrial', 'Honey before bed: a trial registered, no result yet'),
];


export default function WindDownPage() {
  return (
    <>
      <PageTop image="lamp-bedroom" />

      <article>
        <header className="mx-auto max-w-5xl px-5 pt-8 sm:px-8 sm:pt-12">
          <nav aria-label="The reset" className="flex flex-wrap items-center justify-between gap-x-4 text-[0.95rem]">
            <Link href="/" className="inline-flex min-h-[var(--rys-touch)] items-center text-muted">All five days</Link>
            <span className="text-muted">Day 2</span>
          </nav>
          <h1 className="mt-1 max-w-[14ch] text-[2.9rem] sm:text-[4.25rem]">The evening wind-down</h1>
          <p className="mt-5 max-w-prose font-serif text-[1.45rem] italic leading-snug text-muted sm:text-[1.6rem]">
            Falling asleep is not a switch. It is a descent, and it starts about ninety minutes before bed.
          </p>
          <TonightLine />
          <DescentDiagram />
        </header>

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
                How much morning light, and how to fit it in, is <Link href="/morning-light" className="text-gold">tomorrow&rsquo;s page</Link>.
              </p>
            </div>
            <LightPair evening="lamp-bedroom" morning="valley-mist" />
          </div>
        </Band>

        <Band tone="plain" id="tonight" label="tonight">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-14">
            <div className="lg:sticky lg:top-8 lg:self-start">
              <h2 id="tonight-h" className="text-[2rem] lg:text-[2.5rem]">Tonight&rsquo;s wind-down</h2>
              <p className="mt-2 max-w-prose text-muted">
                Four moments, timed from your bedtime. Tick each as you go and it folds away, so the evening closes
                behind you. Tap &ldquo;Why&rdquo; for the reason behind any step. The list is a reminder, not a score.
              </p>
              {hasAudio('wind-down-2.mp3') ? (
                <div className="mt-6 max-w-md">
                  <AudioPlayer
                    src="/audio/wind-down-2.mp3"
                    title="Listen instead"
                    note="The wind-down, spoken. About two and a half minutes. Read by an AI copy of Steven’s voice."
                  />
                </div>
              ) : null}
            </div>
            <WindDownChecklist />
          </div>
        </Band>

        <Band tone="deep" id="wake" label="wake">
          <NightBar />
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
              <MediaSlot kind="audio" title="The six-minute re-settle" length="about 6 minutes, in Steven’s own voice" when="For bedtime, or for when you wake." id="day-2-audio" />
              <Link href="/log" id="day-2-log" className="scroll-mt-4 rounded-2xl border border-line bg-surface px-4 py-4 no-underline">
                <span className="block font-serif text-[1.3rem] leading-tight text-ink">The two-week sleep log</span>
                <span className="mt-1 block text-[0.95rem] text-muted">
                  One short entry a night, kept on this device. Start it tonight.
                </span>
                <span className="mt-2 block text-gold">Open the log</span>
              </Link>
            </div>
            <div id="honey" className="mt-8 scroll-mt-4">
              <Box title="For later: a spoonful of honey" tone="line">
                <p>
                  It sounds like something your grandmother would have told you. Overnight the liver draws down its store
                  of fuel, and the idea is that a little honey before bed tops it up, so the small hours pass more
                  quietly. The first half is physiology. The second half has not been properly tested.
                </p>
                <p>
                  If you are curious, wait until the five days are done, so you know what changed what. Keep a week of
                  ordinary nights in <Link href="/log" className="text-gold">your log</Link>, then a week with one
                  teaspoon shortly before bed, and change nothing else. Have it before you brush your teeth. It is a
                  top-up, not a refill, so more is not a better test.
                </p>
                <p>
                  Skip this one if you have diabetes or take anything that lowers blood sugar. Waking in the night is then
                  a question for your doctor, not for a teaspoon. And honey is never for babies under twelve months.
                </p>
                <p className="flex flex-wrap gap-x-4 gap-y-1"><Tier kind="established" /><Tier kind="contested" /></p>
                {ESSAY_010_URL ? <p><a href={ESSAY_010_URL} className="text-gold">Read the essay, &ldquo;A Spoonful Before Sleep&rdquo;</a></p> : null}
              </Box>
            </div>
          </div>
        </Band>

        <FullPackBand />
        <NextBand day={2} />
        <ClaimsBox sources={SOURCES} kinds={['established', 'observation', 'synthesis', 'contested']} />
      </article>
    </>
  );
}
