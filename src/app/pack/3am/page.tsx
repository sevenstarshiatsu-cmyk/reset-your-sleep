import type { Metadata } from 'next';
import Link from 'next/link';
import { PackMark } from '@/components/PackMark';
import { BreathGuide } from '@/components/BreathGuide';

export const metadata: Metadata = { title: 'The 3am card' };

const HOW = [
  { how: 'Switched on, heart going, mind already working', then: 'Breathe out longer than you breathe in. It will pass. Tomorrow, look at the two hours before bed.' },
  { how: 'Hungry, shaky or warm', then: 'A few mouthfuls of something plain with protein, by low light. Note it in the log tomorrow.' },
  { how: 'Calm and simply awake, the usual time', then: 'Decline the meeting. If you are not drifting after twenty minutes or so, get up, somewhere dim and dull.' },
  { how: 'Something woke you', then: 'Fix it if it is quick: the window, the blanket, the cat. Then back down.' },
];

/**
 * Why 3am on one screen, for the night itself. Always red (see lightScript),
 * no photographs, nothing to read at length.
 */
export default function ThreeAmCard() {
  return (
    <article className="mx-auto max-w-2xl px-5 pb-16 pt-8 sm:px-8">
      <PackMark />
      <h1 className="text-[2.4rem] sm:text-[3rem]">It is the small hours. Your sleep is lighter now.</h1>
      <p className="mt-4 font-serif text-[1.35rem] italic leading-snug text-muted">
        Nothing is wrong. You were easy to nudge, and something nudged you. You will be sleepy again shortly.
      </p>

      <section aria-labelledby="breathe-h" className="mt-10">
        <h2 id="breathe-h" className="sr-only">Breathe</h2>
        <BreathGuide />
      </section>

      <section aria-labelledby="how-h" className="mt-12">
        <h2 id="how-h" className="text-[1.8rem]">How did you wake?</h2>
        <ul className="mt-5 space-y-5">
          {HOW.map((h) => (
            <li key={h.how} className="border-l-2 border-line pl-4">
              <h3 className="text-[1.3rem]">{h.how}</h3>
              <p className="mt-1">{h.then}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="not-h" className="mt-12">
        <h2 id="not-h" className="text-[1.8rem]">Tonight, leave these</h2>
        <p className="mt-3">The clock. The arithmetic. The bathroom light. The problem your mind has just offered you.</p>
        <p className="mt-3">Put the phone down as soon as you can. In the morning, write one line in the log: when, and how.</p>
      </section>

      <p className="mt-12 text-[0.9rem] text-muted">
        Chest pain or pressure, or struggling to breathe, is not a sleep problem. Seek medical care straight away.
      </p>

      <p className="mt-8 text-center">
        <Link href="/pack/why-3am" className="inline-flex min-h-[var(--rys-touch)] items-center text-muted">Why 3am, in full, for the daytime</Link>
      </p>
    </article>
  );
}
