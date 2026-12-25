import type { Metadata } from 'next';
import { PageTop, DayHeader, Band, TonightCard, OlderMap, MediaSlot, NextBand, ClaimsBox, SectionHead, type Source } from '@/components/Page';
import { Tier } from '@/components/Tier';
import { LightTimer } from '@/components/LightTimer';
import { LightLevels } from '@/components/LightLevels';
import { EmbraceFigure } from '@/components/EmbraceDrawings';

export const metadata: Metadata = { title: 'Morning light' };

const SOURCES: Source[] = [
  {
    for: 'The 480 nanometre sensor, and blue above green and red',
    cite: 'Lucas RJ, Peirson SN, Berson DM, et al. Measuring and using light in the melanopsin age. Trends in Neurosciences 2014;37(1):1–9.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4699304/',
  },
  {
    for: 'The melanopsin cells and the line to the master clock',
    cite: 'Hattar S, Liao HW, Takao M, Berson DM, Yau KW. Melanopsin-containing retinal ganglion cells: architecture, projections, and intrinsic photosensitivity. Science 2002;295(5557):1065–1070.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2885915',
  },
  {
    for: 'The morning cortisol lift',
    cite: 'Leproult R, Colecchia EF, L’Hermite-Balériaux M, Van Cauter E. Transition from dim to bright light in the morning induces an immediate elevation of cortisol levels. Journal of Clinical Endocrinology and Metabolism 2001;86(1):151–157. A small study of eight healthy men kept awake overnight: three hours of bright light from 5 am raised cortisol by more than half, and the same light in the afternoon did not.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/11231993/',
  },
  {
    for: 'How long outside, by the sky',
    cite: 'Huberman Lab newsletter. Using light for health. A practical guide; these durations are rules of thumb rather than trial results.',
    href: 'https://www.hubermanlab.com/newsletter/using-light-for-health',
  },
  {
    for: 'Light levels indoors and out',
    cite: 'Typical illuminance figures (living room, office, overcast day, daylight, direct sun), from the standard tables summarised under “Lux”, Wikipedia.',
    href: 'https://en.wikipedia.org/wiki/Lux',
  },
  {
    for: 'The chi health cycle',
    cite: 'Sauer J. Chi Health Cycle: How to Build Chi Flow to your Organs All Through the Day. Hammersmith Books.',
    href: 'https://www.barnesandnoble.com/w/chi-health-cycle-jost-sauer/1137419286',
  },
];

const EMBRACE = [
  { pose: 'root' as const, title: 'Stand and root', text: 'Feet shoulder-width, knees soft, spine long, crown lifting. Three slow breaths; feel the ground.' },
  { pose: 'gather' as const, title: 'Gather from the earth', text: 'Breathing in, turn the palms up and sweep the arms out and up in a wide arc, as if scooping light and warmth up from the horizon.' },
  { pose: 'receive' as const, title: 'Receive the sun', text: 'At the top, palms face the sky. Pause, and imagine drawing the morning’s warmth in through the palms and the point between the brows.' },
  { pose: 'pour' as const, title: 'Pour it down', text: 'Breathing out, turn the palms down and let the hands descend slowly, guiding that warmth down through crown, chest and belly to settle below the navel.' },
];

export default function MorningLight() {
  return (
    <>
      <PageTop image="veranda-sunrise" />
      <article>
        <DayHeader day={3} title="Morning light" lede="We spend the night keeping the dark. We are meant to spend the morning drinking the light.">
          <TonightCard title="Tomorrow morning">
            <p>Get outside into natural light within an hour of waking. Use the timer below. Minute for minute, it is the habit I would start with.</p>
          </TonightCard>
        </DayHeader>

        <Band tone="soft" label="why">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14">
            <div className="max-w-prose">
              <SectionHead id="why-h" tiers={<Tier kind="established" />}>Why the first hour matters most</SectionHead>
              <p className="mt-4">
                If dusk is a door swinging closed, dawn is the same door thrown open. Bright morning light does three
                things at once.
              </p>
              <ul className="mt-4 space-y-3">
                <li><strong className="font-semibold">It starts the clock.</strong> Early light sets the timing of tonight&rsquo;s melatonin, roughly fourteen to sixteen hours later. Meet the morning, and you have scheduled the evening&rsquo;s sleepiness.</li>
                <li><strong className="font-semibold">It lifts the fog.</strong> It clears lingering melatonin, so grogginess burns off sooner.</li>
                <li><strong className="font-semibold">It brings a clean cortisol pulse.</strong> The morning rise is the useful one: a crisp lift into the day that, by rising early, falls again by night.</li>
              </ul>
            </div>
            <div className="self-center">
              <h3 className="mb-5 text-[1.4rem]">Indoors is dimmer than it looks</h3>
              <LightLevels />
            </div>
          </div>
        </Band>

        <Band tone="plain" id="timer" label="timer">
          <SectionHead id="timer-h" tiers={<Tier kind="observation" />}>How long outside</SectionHead>
          <p className="mt-3 max-w-prose text-muted">
            Two rules make or break it: within the first hour of waking, and outdoors. Window glass filters out much of
            what matters. A hat or ordinary glasses are fine.
          </p>
          <div className="mt-10"><LightTimer /></div>
        </Band>

        <Band tone="deep" label="hard">
          <div className="grid gap-8 md:grid-cols-2 md:gap-14">
            <div className="max-w-prose">
              <h2 id="hard-h" className="text-[2rem]">When mornings are hard</h2>
              <ul className="mt-4 space-y-3">
                <li><strong className="font-semibold">Before dawn, or shift work?</strong> Go out at the first light you get, or straight after your main sleep. The clock reads the sequence, not the hour on the wall.</li>
                <li><strong className="font-semibold">No time?</strong> Fold it into something you already do: the first coffee on the step, the walk to the car the long way round, hanging out the washing.</li>
                <li><strong className="font-semibold">Pouring with rain?</strong> Stand under the verandah or an open door. Still far brighter than any room.</li>
                <li><strong className="font-semibold">Can&rsquo;t get out at all?</strong> Sit by the brightest open window you have, and get outside as early as the day allows.</li>
              </ul>
            </div>
            <div className="max-w-prose">
              <SectionHead id="spectrum-h" tiers={<Tier kind="established" />}>Not all light weighs the same</SectionHead>
              <p className="mt-4">
                Ranked by their power to move the clock, blue (around 460 to 480 nanometres) sits at the top, green is
                markedly weaker, and deep red barely registers. That is the logic of the whole reset in one line:
                blue-rich open sky in the morning; warm, red-shifted, dim light at night.
              </p>
            </div>
          </div>
        </Band>

        <Band tone="plain" label="yang">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-14">
            <div className="max-w-prose">
              <SectionHead id="yang-h" tiers={<><Tier kind="classical" /><Tier kind="synthesis" /></>}>The older map: rising yang</SectionHead>
              <p className="mt-4">
                The tradition would say we are doing something larger than setting a clock: we are gathering yang. The
                day is one long breath of the great polarity, with dawn as the hinge on which it turns, the moment yang
                qi kindles and begins its climb toward noon.
              </p>
              <p className="mt-4">
                To step outside at dawn and greet the sun is the small clock in the brain and the great clock in the sky
                agreeing, for a moment, on the time.
              </p>
            </div>
            <OlderMap>
              The writer Jost Sauer takes this literally: move soon after you wake, and let the early windows, Large
              Intestine, then Stomach, then Spleen, do their work.
            </OlderMap>
          </div>
        </Band>

        <Band tone="soft" id="day-3-reel" label="embrace">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
            <div className="lg:sticky lg:top-8 lg:self-start">
              <SectionHead id="embrace-h" tiers={<Tier kind="classical" />}>Embrace the Sun</SectionHead>
              <p className="mt-3 max-w-prose text-muted">
                A short standing qigong to do outdoors in your morning light, facing roughly toward the sun. Move slowly,
                breathe through the nose, and let the breath lead the arms. Six to nine rounds.
              </p>
              <div className="mt-6 max-w-md">
                <MediaSlot kind="video" title="Practise with Steven" length="about 3 minutes" when="Filmed outdoors at sunrise." />
              </div>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {EMBRACE.map((e, i) => (
                <li key={e.title} className="rounded-2xl border border-line bg-canvas px-5 py-5">
                  <div className="flex justify-center"><EmbraceFigure pose={e.pose} label={e.title} /></div>
                  <h3 className="mt-3 text-[1.35rem]"><span className="text-gold">{i + 1}.</span> {e.title}</h3>
                  <p className="mt-1">{e.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-8 max-w-prose text-[0.95rem] text-muted">
            Finish with the hands resting over the lower belly and three quiet breaths. Gentle practices for comfort:
            stop if anything feels uncomfortable, and never look directly at the sun.
          </p>
        </Band>

        <Band tone="plain" label="eyes">
          <h2 id="eyes-h" className="text-[2rem]">Two small practices for the eyes</h2>
          <p className="mt-2"><Tier kind="observation" /></p>
          <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-14">
            <div className="max-w-prose">
              <h3 className="text-[1.4rem]">Soft horizon gaze, one to two minutes</h3>
              <p className="mt-2">
                Outside in the morning, let your eyes rest on the furthest point you can see: a ridgeline, the horizon,
                treetops. Let the gaze go soft and wide, taking in the whole edge of vision. It pairs well with your
                morning light.
              </p>
            </div>
            <div className="max-w-prose">
              <h3 className="text-[1.4rem]">Palming and blinking, one minute</h3>
              <p className="mt-2">
                Rub the palms together until warm, cup them over closed eyes with no pressure, and rest in the warm dark
                for a few slow breaths. Lower the hands and blink softly a dozen times.
              </p>
            </div>
          </div>
        </Band>

        <NextBand day={3} />
        <ClaimsBox sources={SOURCES} kinds={['established', 'classical', 'observation', 'synthesis']} />
      </article>
    </>
  );
}
