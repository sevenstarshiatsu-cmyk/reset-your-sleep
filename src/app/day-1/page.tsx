import type { Metadata } from 'next';
import { PageTop, DayHeader, Band, TonightCard, OlderMap, MediaSlot, NextBand, ClaimsBox, SectionHead, type Source } from '@/components/Page';
import { Tier, TierLegend } from '@/components/Tier';
import { OrganClock } from '@/components/OrganClock';
import { NightShape } from '@/components/NightShape';
import { DAYS } from '@/content/days';
import { ESSAY_007_URL } from '@/content/links';

export const metadata: Metadata = { title: 'Two maps of one night' };

const SOURCES: Source[] = [
  {
    for: 'The third kind of light cell',
    cite: 'Berson DM, Dunn FA, Takao M. Phototransduction by retinal ganglion cells that set the circadian clock. Science 2002;295(5557):1070–1073.',
    href: 'https://ui.adsabs.harvard.edu/abs/2002Sci...295.1070B/abstract',
  },
  {
    for: 'Melanopsin and the line to the master clock',
    cite: 'Hattar S, Liao HW, Takao M, Berson DM, Yau KW. Melanopsin-containing retinal ganglion cells: architecture, projections, and intrinsic photosensitivity. Science 2002;295(5557):1065–1070.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2885915',
  },
  {
    for: 'The 480 nanometre sensor',
    cite: 'Lucas RJ, Peirson SN, Berson DM, et al. Measuring and using light in the melanopsin age. Trends in Neurosciences 2014;37(1):1–9.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4699304/',
  },
  {
    for: 'Light from above',
    cite: 'Glickman G, Hanifin JP, Rollag MD, et al. Inferior retinal light exposure is more effective than superior retinal exposure in suppressing melatonin in humans. Journal of Biological Rhythms 2003;18(1):71–79.',
    href: 'https://journals.sagepub.com/doi/abs/10.1177/0748730402239678',
  },
  {
    for: 'The hun in the eyes, and Tang Zonghai (also known as Tang Rongchuan)',
    cite: 'Fruehauf H. Insomnia and vivid dreaming in Chinese medical thinking. Classical Chinese Medicine.',
    href: 'https://classicalchinesemedicine.org/insomnia-vivid-dreaming-chinese-medical-thinking/',
  },
  {
    for: 'The chi health cycle',
    cite: 'Sauer J. Chi Health Cycle: How to Build Chi Flow to your Organs All Through the Day. Hammersmith Books.',
    href: 'https://www.barnesandnoble.com/w/chi-health-cycle-jost-sauer/1137419286',
  },
];

export default function Day1() {
  return (
    <>
      <PageTop image="moon-hills" />
      <article>
        <DayHeader day={1} title="Two maps of one night" lede="The foundation the whole reset stands on. Read it once, slowly. Everything that follows hangs off these ideas.">
          <TonightCard>
            <p>Nothing new to set up. Keep the red screen going, and before bed, find where tonight sits on the clock below.</p>
          </TonightCard>
        </DayHeader>

        <Band tone="soft" id="day-1-guide" label="welcome">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
            <div className="max-w-prose">
              <h2 id="welcome-h" className="text-[2rem] lg:text-[2.4rem]">Welcome</h2>
              <p className="mt-4">Hi, and welcome. I&rsquo;m Steven.</p>
              <p className="mt-4">
                Over five days I am going to give you back one thing: the difference between light and dark, and when
                your body expects each. Not with a supplement or a gadget, but by restoring a hygiene we have very nearly
                forgotten.
              </p>
              <p className="mt-4">
                We are the best-lit humans who have ever lived, and few of us would say the best-slept. We sanitise our
                water, our hands and our kitchen benches. Yet the one exposure that reaches all the way to the master
                clock in the brain, light itself and its absence, we manage with almost no discipline at all.
              </p>
            </div>
            <div className="self-start space-y-3">
              <MediaSlot kind="video" title="Welcome, and the hour of the Liver" length="about 75 seconds" when="Steven, on camera." />
              <a href={ESSAY_007_URL} className="block rounded-2xl border border-line bg-canvas px-4 py-4 no-underline">
                <span className="block font-serif text-[1.3rem] leading-tight text-ink">The essay the reset grew out of</span>
                <span className="block text-[0.9rem] text-muted">&ldquo;The Hour of the Liver&rdquo;, on the Steven Booth Journal.</span>
                <span className="mt-1 block text-gold">Read the essay</span>
              </a>
            </div>
          </div>
        </Band>

        <Band tone="plain" label="how">
          <div className="grid gap-8 md:grid-cols-2 md:gap-14">
            <div className="max-w-prose">
              <h2 id="how-h" className="text-[2rem]">How to read this</h2>
              <p className="mt-4">
                You will see two languages side by side: modern physiology and classical Chinese medicine. I am not
                asking you to believe one to use the other. They are two maps of the same country, one drawing the roads
                and the other the rivers. Where the science is still arguing with itself, I say so.
              </p>
            </div>
            <div className="self-center"><TierLegend kinds={['established', 'classical', 'synthesis']} /></div>
          </div>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {DAYS.map((d) => (
              <li key={d.n} className="bg-canvas px-5 py-4">
                <span className="block text-[0.9rem] text-muted">{d.label}</span>
                <span className="block font-serif text-[1.25rem] leading-tight text-ink">{d.title}</span>
              </li>
            ))}
          </ol>
        </Band>

        <Band tone="deep" id="architecture" label="arch">
          <div className="max-w-prose">
            <SectionHead id="arch-h" tiers={<Tier kind="established" />}>Understanding one: a night has an architecture</SectionHead>
            <p className="mt-4">
              A night of sleep is not one flat state. The first half is dominated by deep, slow-wave sleep: the
              physically restorative part, when growth hormone is released, tissue is repaired, and the brain appears to
              clear the day&rsquo;s metabolic debris. The second half tilts toward lighter sleep and longer stretches of
              dreaming, the part that sorts memory and emotion.
            </p>
          </div>
          <NightShape />
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-14">
            <p className="max-w-prose">
              By two to four in the morning you have banked most of your deep sleep. What remains is lighter and far more
              open to disturbance. So the 3am problem is often not that something dramatic happens at 3am. It is that at
              3am you are open to things that would not have touched you at midnight: the same small surge of a stress
              hormone, the same dip in blood sugar, the same cat on the bed.
            </p>
            <p className="max-w-prose">
              Brief awakenings are normal. A healthy sleeper surfaces many times a night, at the end of each cycle of
              roughly ninety minutes, turns over, and drops back under without remembering it. You were never meant to
              sleep like a stone. What has gone wrong is usually not the waking. It is the staying awake.
            </p>
          </div>
        </Band>

        <Band tone="plain" id="organ-clock" label="clock">
          <div className="max-w-prose">
            <SectionHead id="clock-h" tiers={<><Tier kind="classical" /><Tier kind="synthesis" /></>}>Understanding two: the older map named the same hours</SectionHead>
            <p className="mt-4">
              Long before anyone had a microscope or a clock-gene assay, Chinese medicine divided the day into twelve
              two-hour windows, each governed by an organ system. It is often called the organ clock; the writer Jost
              Sauer calls it the chi health cycle, a rhythm you live inside rather than consult.
            </p>
            <p className="mt-4">
              Read from the evening into the dawn, each window often rhymes with something modern physiology has found at
              the same time of night. Tap any window. Treat the rhymes as thoughtful synthesis, not proven equivalence.
            </p>
          </div>
          <div className="mt-10"><OrganClock /></div>
        </Band>

        <Band tone="soft" id="liver-hour" label="liver">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-14">
            <div className="max-w-prose">
              <SectionHead id="liver-h" tiers={<Tier kind="synthesis" />}>Where the two maps meet: 1 to 3am</SectionHead>
              <p className="mt-4">
                The physiological account (melatonin, glucose, cortisol, a liver busy overnight) and the classical
                account (thin Liver Blood, the unmoored hun) arrive at the same bedside from opposite directions. They
                describe the same person: the wired small-hours waker, worse under stress, common in the perimenopausal
                years, when both the hormonal tide and the Liver&rsquo;s stored yin run low.
              </p>
            </div>
            <OlderMap>
              “When a person lies down, the Blood returns to the Liver.” So says the Su Wen, and the hun is said to go home with it.
            </OlderMap>
          </div>
        </Band>

        <Band tone="plain" id="the-eye" label="eye">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-14">
            <div className="max-w-prose">
              <SectionHead id="eye-h" tiers={<><Tier kind="established" /><Tier kind="classical" /></>}>The eye is the door</SectionHead>
              <p className="mt-4">
                In 2002, two papers in the journal Science (Berson, Dunn and Takao; Hattar and colleagues) showed that
                the retina holds a third kind of light-sensitive cell beyond the rods and cones. These cells carry a
                pigment, melanopsin, most sensitive to blue light around 480 nanometres. They run a dedicated line to the
                master clock in the brain, and their main job is to answer one question for the body: is it day?
              </p>
              <p className="mt-4">
                Two quirks matter. This pathway does not tune light out the way conscious vision does, so evening light
                keeps registering with the clock long after it has stopped feeling bright. And the lower part of the retina,
                the part that looks up, appears to respond most strongly to light at night. Overhead light may speak most directly to
                the part of you that decides whether it is night.
              </p>
            </div>
            <OlderMap>
              In Chinese medicine the hun is said to reside in the eyes by day and return to the Liver when we close them.
              The Qing-dynasty physician Tang Zonghai described restless, crowded dreaming when it cannot settle. Two
              traditions, centuries apart, stationed the same guard at the same gate.
            </OlderMap>
          </div>
          <div className="mx-auto mt-14 max-w-2xl rounded-2xl border border-gold/60 bg-surface px-5 py-6 text-center sm:px-8">
            <p className="font-serif text-[1.6rem] leading-snug text-ink">The one lever, stated plainly</p>
            <p className="mt-3">
              Both maps point the same way: darker nights, and bright natural light first thing in the morning. Do
              nothing but those two, consistently, and you have done most of the work.
            </p>
          </div>
        </Band>

        <NextBand day={1} />
        <ClaimsBox sources={SOURCES} kinds={['established', 'classical', 'synthesis']} />
      </article>
    </>
  );
}
