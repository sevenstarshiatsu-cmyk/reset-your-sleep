import type { Metadata } from 'next';
import Link from 'next/link';
import { ESSAY_011_URL } from '@/content/links';
import { PageTop, DayHeader, Band, TonightCard, NextBand } from '@/components/Page';

export const metadata: Metadata = { title: 'Is there something I can take?' };

const PARTS = [
  {
    title: 'Light first',
    text: 'Nothing you swallow can outvote a ceiling light at ten at night or a morning spent indoors. If the last four days are not yet habits, that is where the gains still are, and they cost nothing.',
  },
  {
    title: 'One thing, for one reason',
    text: 'If you do try something, try one thing at a time, for a reason you can name, and watch what changes. Taking six things at once is a good way to spend money and learn nothing about what helped.',
  },
  {
    title: 'Your picture is individual',
    text: 'What suits one sleeper can be wrong for another, and some things interact with medications. If you take any medication or have a health condition, bring this up with your primary care provider before you add anything.',
  },
];

export default function Day4() {
  return (
    <>
      <PageTop image="teapot" />
      <article>
        <DayHeader day={4} title="Is there something I can take?" lede="Once people fix the light, the next question is almost always the same. The honest answer has three parts.">
          <TonightCard>
            <p>Nothing to add. Keep the evening dim and the morning bright, and keep the log going.</p>
          </TonightCard>
        </DayHeader>

        <Band tone="soft" label="answer">
          <h2 id="answer-h" className="sr-only">The honest answer</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {PARTS.map((p, i) => (
              <li key={p.title} className="rounded-2xl border border-line bg-canvas px-5 py-6">
                <span className="font-serif text-[2.4rem] leading-none text-gold" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-2 text-[1.6rem]">{p.title}</h3>
                <p className="mt-2">{p.text}</p>
              </li>
            ))}
          </ol>
        </Band>

        <Band tone="plain" label="why">
          <div className="grid gap-8 md:grid-cols-2 md:gap-14">
            <div className="max-w-prose">
              <h2 id="why-h" className="text-[2rem]">Why no names here</h2>
              <p className="mt-4">
                It is not coyness. The right answer depends on the person, and a page read by many people cannot see
                you. What helps a wired 3am waker is not what helps someone who cannot get to sleep at all.
              </p>
            </div>
            <div className="max-w-prose">
              <h2 className="text-[2rem]">The most useful thing you have</h2>
              <p className="mt-4">
                Your sleep log. Two weeks of it is the best starting point for any conversation about what might suit
                you, with your primary care provider or anyone else.
              </p>
              <Link href="/log" className="mt-4 inline-flex min-h-[var(--rys-touch)] items-center text-gold">Open the log</Link>
            </div>
          </div>
          <a href={ESSAY_011_URL} className="mt-10 block max-w-2xl rounded-2xl border border-line bg-surface px-4 py-4 no-underline">
            <span className="block font-serif text-[1.3rem] leading-tight text-ink">The longer, honest answer</span>
            <span className="block text-[0.9rem] text-muted">&ldquo;The Chemistry of a Quieter Night&rdquo;, on the Steven Booth Journal.</span>
            <span className="mt-1 block text-gold">Read the essay</span>
          </a>
        </Band>

        <NextBand day={4} />
      </article>
    </>
  );
}
