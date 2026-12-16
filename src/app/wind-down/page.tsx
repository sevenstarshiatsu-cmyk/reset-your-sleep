import type { Metadata } from 'next';
import Link from 'next/link';
import { DescentDiagram } from '@/components/DescentDiagram';
import { WindDownChecklist, type WindDownStep } from '@/components/WindDownChecklist';
import { Tier, TierLegend } from '@/components/Tier';
import { Opener } from '@/components/Opener';
import { TonightLine } from '@/components/TonightLine';

export const metadata: Metadata = { title: 'The evening wind-down' };

const STEPS: WindDownStep[] = [
  {
    id: 'overhead',
    minutesBefore: 90,
    whenLabel: '90 minutes before',
    action: 'Overhead lights off. Low, warm lamps only.',
    why: 'The cells in your eye that set the body clock appear to be concentrated in the lower part of the retina, the part that looks up. Ceiling light may have the most direct line to your clock.',
    tier: 'established',
  },
  {
    id: 'loops',
    minutesBefore: 90,
    whenLabel: '90 minutes before',
    action: 'Stop work and email. Close the day’s open loops.',
    why: 'Late problem-solving loads the queue that runs at 3am.',
    tier: 'observation',
  },
  {
    id: 'screens',
    minutesBefore: 60,
    whenLabel: '60 minutes before',
    action: 'Screens down, or red. If the sunset automation is set, the phone is already red. If not, triple-click. Warm the TV and the room.',
    why: 'The clock’s light sensor is most sensitive to blue light around 480 nanometres, so a bright screen reads as noon. And the scroll keeps the mind switched on.',
    tier: 'established',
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
    action: 'Something dull and analogue: a paper book, a warm shower, slow stretching.',
    why: 'Boredom is the on-ramp to sleep. Stimulation is the off-ramp.',
    tier: 'observation',
  },
  {
    id: 'breath',
    minutesBefore: 0,
    whenLabel: 'In bed',
    action: 'Lengthen the exhale: in for four, out for six to eight, for a few minutes. Or play the six-minute re-settle.',
    why: 'A long out-breath seems to shift the nervous system off watch. It is also something to do with a busy mind that is not thinking.',
    tier: 'synthesis',
  },
  {
    id: 'dark',
    minutesBefore: null,
    whenLabel: 'All night',
    action: 'Black out the window, cover the standby lights, phone off the pillow.',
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

export default function WindDownPage() {
  return (
    <>
    <Opener slug="lamp-bedroom" />
    <article className="mx-auto max-w-5xl px-5 sm:px-8">
      <header className="pt-8 sm:pt-12">
        <p className="text-[0.95rem] text-muted">
          <Link href="/#day-2" className="text-muted">Day 2</Link> of the reset
        </p>
        <h1 className="mt-3 max-w-[14ch] text-[2.9rem] sm:text-[4.25rem]">The evening wind-down</h1>
        <p className="mt-5 max-w-prose font-serif text-[1.45rem] italic leading-snug text-muted sm:text-[1.6rem]">
          Falling asleep is not a switch. It is a descent, and it starts about ninety minutes before bed.
        </p>
        <TonightLine />
        <DescentDiagram />
      </header>

      <section id="tonight" className="mt-16 max-w-2xl scroll-mt-6" aria-labelledby="tonight-h">
        <h2 id="tonight-h" className="text-[2rem]">Tonight&rsquo;s wind-down</h2>
        <p className="mt-2 max-w-prose text-muted">
          Set your usual bedtime and the times fill themselves in. Tick as you go, or don&rsquo;t: the list is a
          reminder, not a score.
        </p>
        <div className="mt-6">
          <WindDownChecklist steps={STEPS} />
        </div>
      </section>

      <section className="mt-16 max-w-prose" aria-labelledby="levers-h">
        <h2 id="levers-h" className="text-[2rem]">If you do nothing else</h2>
        <p className="mt-3">
          Two levers move the most. Get outside into natural light within an hour of waking. And let the last hour
          before bed go warm, dim and screen-free, overhead lights off first.
        </p>
        <p className="mt-3 text-muted">
          The morning dose, for the other end of the day: about five minutes under clear sky, ten to twenty under
          cloud, twenty to thirty in heavy grey or rain. Outdoors, not through glass.{' '}
          <Link href="/#day-3">Morning light is Day 3.</Link>
        </p>
      </section>

      <section id="wake" className="mt-16 max-w-prose scroll-mt-6" aria-labelledby="wake-h">
        <h2 id="wake-h" className="text-[2rem]">If you wake in the night</h2>
        <div className="mt-4 space-y-5">
          <div>
            <h3 className="text-[1.4rem]">Don&rsquo;t fight it lying there</h3>
            <p className="mt-1">
              Awake and not drifting off after twenty minutes or so? Get up. Lying awake rehearses the habit that bed
              is for thinking. Back to bed when you feel sleepy.
            </p>
            <p className="mt-2 text-muted">
              If you have bipolar disorder or epilepsy, are unsteady on your feet at night, take medication to help you
              sleep, or drive or operate machinery for work, bring this one up with your primary care provider before
              you use it. Getting up can cost some sleep in the short run, and that is not neutral for you.
            </p>
            <p className="mt-2"><Tier kind="established" /></p>
          </div>
          <div>
            <h3 className="text-[1.4rem]">Keep the light warm and low</h3>
            <p className="mt-1">A dull book in another room, no overhead lights, no bathroom floodlight.</p>
          </div>
          <div>
            <h3 className="text-[1.4rem]">Stop checking the clock</h3>
            <p className="mt-1">Turn it away. Knowing the time only adds arithmetic and dread.</p>
          </div>
          <div>
            <h3 className="text-[1.4rem]">Take the drama out</h3>
            <p className="mt-1">
              &ldquo;I&rsquo;m awake, my sleep is lighter now, I&rsquo;ll be sleepy again shortly&rdquo; is true, and it keeps
              the wake small.
            </p>
          </div>
          <div>
            <h3 className="text-[1.4rem]">Decline the invitation to think</h3>
            <p className="mt-1">
              The brain has learned that 3am is productive. Declining the meeting, night after night, is how the booking
              eventually lapses.
            </p>
            <p className="mt-2"><Tier kind="observation" /></p>
          </div>
        </div>
      </section>

      <section className="mt-16 max-w-prose rounded-2xl border border-line px-5 py-5" aria-labelledby="also-h">
        <h2 id="also-h" className="text-[1.6rem]">Also on Day 2</h2>
        <ul className="mt-3 space-y-3">
          <li>
            <span className="text-ink">The six-minute re-settle,</span>{' '}
            <span className="text-muted">in Steven&rsquo;s voice, for bedtime or for when you wake. It arrives here after the January recording.</span>
          </li>
          <li>
            <span className="text-ink">The two-week sleep log.</span>{' '}
            <span className="text-muted">One short entry a night. Start it tonight; on Day 5 you&rsquo;ll see what to do with it.</span>
          </li>
        </ul>
      </section>

      <section className="mt-16 max-w-2xl border-t border-line pt-8" aria-labelledby="sources-h">
        <h2 id="sources-h" className="text-[1.6rem]">How sure is each line?</h2>
        <p className="mt-2 max-w-prose text-[0.95rem] text-muted">
          Every claim carries one of these marks, so you know which ground you are standing on.
        </p>
        <div className="mt-5"><TierLegend kinds={['established', 'observation', 'synthesis']} /></div>

        <h3 className="mt-10 text-[1.35rem]">Sources checked for this page</h3>
        <ol className="mt-3 space-y-3 text-[0.9rem] leading-snug text-muted">
          {SOURCES.map((s) => (
            <li key={s.href}>
              <span className="text-ink">{s.for}.</span> {s.cite}{' '}
              <a href={s.href} className="text-gold" rel="noreferrer">Read it</a>
            </li>
          ))}
        </ol>
      </section>
    </article>
    </>
  );
}
