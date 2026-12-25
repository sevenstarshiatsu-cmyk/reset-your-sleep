import type { Metadata } from 'next';
import Link from 'next/link';
import { BreathGuide } from '@/components/BreathGuide';
import { MediaSlot } from '@/components/Page';
import { WAKE } from '@/content/wake';

export const metadata: Metadata = { title: 'Awake in the night' };

/**
 * The night screen. Always red (see lightScript), no photographs, nothing to
 * scroll for. Just what helps at 3am.
 */
export default function NightScreen() {
  return (
    <article className="mx-auto max-w-2xl px-5 pb-16 pt-8 sm:px-8">
      <h1 className="text-[2.4rem] sm:text-[3rem]">You&rsquo;re awake. That&rsquo;s all right.</h1>
      <p className="mt-4 font-serif text-[1.35rem] italic leading-snug text-muted">
        Your sleep is lighter now, and you will be sleepy again shortly. Put the phone down as soon as you can.
      </p>

      <section aria-labelledby="breathe-h" className="mt-10">
        <h2 id="breathe-h" className="sr-only">Breathe</h2>
        <BreathGuide />
      </section>

      <section aria-labelledby="resettle-h" className="mt-12">
        <h2 id="resettle-h" className="sr-only">Listen</h2>
        <MediaSlot kind="audio" title="The six-minute re-settle" length="about 6 minutes, in Steven’s own voice" when="Lights off, phone face down, just listen." />
      </section>

      <section aria-labelledby="steps-h" className="mt-12">
        <h2 id="steps-h" className="text-[1.8rem]">If it&rsquo;s not passing</h2>
        <ul className="mt-6 space-y-7">
          {WAKE.map((w) => (
            <li key={w.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4">
              <span className="pt-1 text-[rgb(var(--rys-ornament))]">{w.icon}</span>
              <div>
                <h3 className="text-[1.3rem]">{w.title}</h3>
                <p className="mt-1">{w.text}</p>
                {(w.nightExtra ?? w.extra) ? <p className="mt-2">{w.nightExtra ?? w.extra}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-12 text-[0.9rem] text-muted">If nights like this go on for weeks, bring it up with your primary care provider.</p>

      <p className="mt-8 text-center">
        <Link href="/wind-down" className="inline-flex min-h-[var(--rys-touch)] items-center text-muted">Back to the wind-down</Link>
      </p>
    </article>
  );
}
