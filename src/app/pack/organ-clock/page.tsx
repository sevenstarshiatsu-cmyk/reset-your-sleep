import type { Metadata } from 'next';
import Link from 'next/link';
import { Band, ClaimsBox, SectionHead } from '@/components/Page';
import { PackHeader, PackNext, PackFoot, Box } from '@/components/Pack';
import { Tier } from '@/components/Tier';
import { OrganClock } from '@/components/OrganClock';
import { nextPiece } from '@/content/pack';
import { src } from '@/content/sources';

export const metadata: Metadata = { title: 'The organ clock' };

const SOURCES = [
  src('hun', 'The hun, the Liver hour and sleep in the classical literature'),
  src('stages', 'Deep sleep early in the night, lighter sleep later'),
];

export default function OrganClockPage() {
  return (
    <>
      <article>
        <PackHeader image="moon-bowl" adds="Day 1 of the free reset has the live clock. Here you read it beside your sleep log, with a poster and a wallpaper to keep."
          title="The organ clock"
          when="Week three"
          lede="Two maps of the same night. One was drawn in laboratories, the other over two thousand years of watching people sleep."
        >
          <p className="mt-6 max-w-prose">
            The classical Chinese clock gives each two-hour window of the day to an organ system. Read it as a map of
            tendencies, not a timetable of faults. Set beside your sleep log, it gives you a second way to read the
            hour you wake.
          </p>
        </PackHeader>

        <Band tone="soft" id="clock" label="clock">
          <SectionHead id="clock-h" tiers={<><Tier kind="classical" /><Tier kind="established" /><Tier kind="synthesis" /></>}>The clock, now</SectionHead>
          <p className="mt-3 max-w-prose text-muted">The window you are in is marked. Tap any other to read it.</p>
          <div className="mt-8"><OrganClock /></div>
        </Band>

        <Band tone="plain" id="read" label="read">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHead id="read-h" tiers={<Tier kind="synthesis" />}>Reading your log against it</SectionHead>
              <div className="mt-4 max-w-prose space-y-3">
                <p>
                  After two weeks of <Link href="/log" className="text-gold">the sleep log</Link>, look down the
                  column of waking times. If they cluster, find that window on the clock and read both halves: what
                  physiology says is happening then, and what the older map says.
                </p>
                <p>
                  Then read the column beside it: how you woke. The hour tells you where to look; how you woke tells
                  you what you are looking at. <Link href="/pack/why-3am#yours" className="text-gold">Why 3am</Link>{' '}
                  takes it from there.
                </p>
              </div>
            </div>
            <Box title="How far to trust it" tone="line">
              <p>
                The organ clock is a classical teaching, not a finding. Nobody has shown in a trial that waking at a
                given hour points to a given organ, and I do not read it that way.
              </p>
              <p>
                What it offers is a set of well-worn observations about how the night tends to move, and a language
                for noticing your own.
              </p>
            </Box>
          </div>
        </Band>

        <Band tone="deep" id="keep" label="keep">
          <SectionHead id="keep-h">Two to keep</SectionHead>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-canvas px-5 py-5">
              <h3 className="text-[1.5rem]">The poster</h3>
              <p className="mt-2">The whole clock on one A4 page, both maps side by side. For the wall, or the inside of a cupboard door.</p>
              <a href="/pack/organ-clock-poster.pdf" download className="rys-primary mt-4 inline-flex min-h-[3rem] items-center rounded-full bg-ink px-7 text-canvas no-underline">Download the poster (PDF)</a>
            </div>
            <div className="rounded-2xl border border-line bg-canvas px-5 py-5">
              <h3 className="text-[1.5rem]">The phone wallpaper</h3>
              <p className="mt-2">The night half of the clock, dark and warm, so the lock screen you see at 3am says something kinder than the time.</p>
              <a href="/pack/organ-clock-wallpaper.png" download className="rys-primary mt-4 inline-flex min-h-[3rem] items-center rounded-full bg-ink px-7 text-canvas no-underline">Download the wallpaper (PNG)</a>
            </div>
          </div>
        </Band>

        <PackNext next={nextPiece('organ-clock')} />
        <ClaimsBox sources={SOURCES} kinds={['classical', 'established', 'synthesis']} />
        <PackFoot />
      </article>
    </>
  );
}
