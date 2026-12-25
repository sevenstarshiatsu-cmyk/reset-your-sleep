import type { Metadata } from 'next';
import Link from 'next/link';
import { Band, ClaimsBox, SectionHead } from '@/components/Page';
import { PackHeader, PackNext, PackFoot, Fold } from '@/components/Pack';
import { Tier } from '@/components/Tier';
import { ANSWERS, MORE_ANSWERS, type QA } from '@/content/answered';
import { src } from '@/content/sources';
import { ESSAY_007_URL } from '@/content/links';

export const metadata: Metadata = { title: 'Sleep, Answered' };

const SOURCES = [
  src('stages', 'Lighter sleep in the second half of the night, and brief wakings between cycles'),
  src('alcohol', 'Alcohol and the second half of the night'),
  src('ereaders', 'Evening light and a later clock'),
  src('writing', 'Writing the day down before bed'),
  src('cbti', 'A steady wake time'),
  src('segmented', 'Sleeping in two stretches, and the debate about how common it was'),
  src('hun', 'The Liver hour in the classical literature'),
  src('shift', 'Shift work'),
  src('snoring', 'Snoring, and when it needs a doctor'),
  src('menopause', 'Sleep in the years around menopause'),
  src('children', 'Sleep and screen guidelines for children and young people'),
];

function Answer({ qa, n }: { qa: QA; n: number }) {
  return (
    <div id={qa.id} className="scroll-mt-4">
      <Fold
        title={<><span className="mr-2 text-muted">{n}.</span>{qa.q}</>}
        hint={<span className="flex flex-wrap gap-x-4 gap-y-1">{qa.tiers.map((t) => <Tier key={t} kind={t} />)}</span>}
      >
        <div className="max-w-prose space-y-3">{qa.a}</div>
      </Fold>
    </div>
  );
}

export default function Answered() {
  return (
    <>
      <article>
        <PackHeader image="armchair-book" adds="Only in the Full Pack: the questions five short days leave open."
          title="Sleep, Answered"
          when="Whenever you like"
          lede="The questions people ask me most about sleep: what holds up, what does not, and what your body has been trying to say all along."
        >
          <p className="mt-6 max-w-prose">
            These are the questions I am actually asked, roughly in the order I am asked them. Each answer is marked
            for the ground it stands on, because the difference matters. Open the ones that are yours.
          </p>
        </PackHeader>

        <Band tone="soft" id="questions" label="questions">
          <SectionHead id="questions-h">Twelve questions</SectionHead>
          <div className="mt-6 grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-4">
            {ANSWERS.map((qa, i) => <Answer key={qa.id} qa={qa} n={i + 1} />)}
          </div>
        </Band>

        <Band tone="plain" id="more" label="more">
          <SectionHead id="more-h">Four more, for particular lives</SectionHead>
          <p className="mt-3 max-w-prose text-muted">
            General guidance from Australian public health sources, for the situations the first twelve do not reach.
          </p>
          <div className="mt-6 grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-4">
            {MORE_ANSWERS.map((qa, i) => <Answer key={qa.id} qa={qa} n={ANSWERS.length + i + 1} />)}
          </div>
        </Band>

        <Band tone="deep" id="onward" label="onward">
          <SectionHead id="onward-h">Where to go next</SectionHead>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-[1.4rem]">The free reset</h3>
              <p className="mt-2">Five days, six emails: the phone setup, the wind-down, the morning light and the honest answer on supplements.</p>
              <Link href="/" className="mt-1 inline-flex min-h-[var(--rys-touch)] items-center text-gold">Back to the five days</Link>
            </div>
            <div>
              <h3 className="text-[1.4rem]">The Journal</h3>
              <p className="mt-2">Essays on the quiet intelligence of the body, including the full story of the 3am hour, <em>The Hour of the Liver</em>.</p>
              <a href={ESSAY_007_URL} className="mt-1 inline-flex min-h-[var(--rys-touch)] items-center text-gold">Read the essay</a>
            </div>
            <div>
              <h3 className="text-[1.4rem]">A sleep review</h3>
              <p className="mt-2">Twenty minutes by video, for Full Pack owners who want a closer look at their own picture.</p>
              <Link href="/pack#review" className="mt-1 inline-flex min-h-[var(--rys-touch)] items-center text-gold">How it works</Link>
            </div>
          </div>
        </Band>

        <PackNext />
        <ClaimsBox sources={SOURCES} kinds={['established', 'classical', 'observation', 'contested']} />
        <PackFoot />
      </article>
    </>
  );
}
