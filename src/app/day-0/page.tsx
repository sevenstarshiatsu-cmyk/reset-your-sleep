import type { Metadata } from 'next';
import { PageTop, DayHeader, Band, TonightCard, MediaSlot, NextBand, ClaimsBox, SectionHead, type Source } from '@/components/Page';
import { DrawnScreen, Step } from '@/components/DrawnScreen';
import { Tier } from '@/components/Tier';

export const metadata: Metadata = { title: 'Turn the phone red tonight' };

const SOURCES: Source[] = [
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
    for: 'Rick Rubin’s red evenings',
    cite: 'Huberman Lab podcast. Rick Rubin: Protocols to Access Creative Energy and Process. December 2023.',
    href: 'https://www.hubermanlab.com/episode/rick-rubin-protocols-to-access-creative-energy-and-process',
  },
  {
    for: 'Samsung steps',
    cite: 'Samsung Canada support. Help reduce eye fatigue on your Galaxy phone (Eye comfort shield). Checked 17 December 2026.',
    href: 'https://www.samsung.com/ca/support/mobile-devices/galaxy-phone-help-reduce-eye-fatigue',
  },
  {
    for: 'Google Pixel steps',
    cite: 'Google Pixel Phone Help. Change your screen colours at night (Night Light, Bedtime mode). Checked 17 December 2026.',
    href: 'https://support.google.com/pixelphone/answer/7169926?hl=en',
  },
];

const ANDROID = [
  {
    brand: 'Samsung Galaxy',
    schedule: 'Settings, Display, Eye comfort shield. Choose Custom, set the schedule to Sunset to sunrise, and slide the colour temperature fully warm.',
    tap: 'Swipe down with two fingers and tap the Eye comfort shield tile. Touch and hold it to reach the settings.',
  },
  {
    brand: 'Google Pixel',
    schedule: 'Settings, Display & touch, Night Light. Tap Schedule and choose Turns on from sunset to sunrise. Location needs to be on for this.',
    tap: 'Add the Night Light tile to Quick Settings. Bedtime mode, under Digital Wellbeing, can also turn the screen grey at bedtime.',
  },
  {
    brand: 'Other phones',
    schedule: 'Look under Settings, Display for Night Light, Eye comfort, Reading mode or Blue light filter. Set it to sunset to sunrise with the warmth fully up.',
    tap: 'Most phones let you add the same setting to the pull-down panel. Some also offer a colour filter or colour correction under Accessibility.',
  },
];

export default function Day0() {
  return (
    <>
      <PageTop image="red-phone" />
      <article>
        <DayHeader day={0} title="Turn the phone red tonight" lede="The fastest win in the whole reset. About a minute to set up, once, and then it runs itself every evening.">
          <TonightCard>
            <p>Set up the red screen below, then add the sunset automation so you never have to remember it.</p>
          </TonightCard>
        </DayHeader>

        <Band tone="soft" label="why">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-14">
            <div className="max-w-prose">
              <SectionHead id="why-h" tiers={<Tier kind="established" />}>Why red</SectionHead>
              <p className="mt-4">
                There is a set of cells in your eye whose only job is to tell your brain whether it is daytime. They are
                most sensitive to blue light at around 480 nanometres: the blue of a midday sky, and of the screen you
                may be reading this on. Late in the evening that light tells the master clock it is still day, and
                holds back melatonin, the hormone that should be rising to carry you into sleep.
              </p>
              <p className="mt-4">
                A screen at night is a double hit. The blue light says &ldquo;stay awake&rdquo;, and the endless scroll
                keeps the reward system saying &ldquo;stay interested&rdquo;. Turning the screen deep red removes most
                of the blue, and as a bonus makes the phone far less appealing and easier to put down.
              </p>
              <p className="mt-4 text-muted">
                This will not fix your sleep on its own. It is one clear signal, among several, that the day is ending.
              </p>
            </div>
            <aside className="self-start rounded-2xl border border-line bg-canvas px-5 py-5">
              <p className="font-serif text-[1.3rem] leading-snug text-ink">Where the idea came from</p>
              <p className="mt-2 text-[0.95rem] text-muted">
                The music producer Rick Rubin has described keeping his evenings in red light, phone screen included,
                in a conversation with the neuroscientist Andrew Huberman. An anecdote, not a trial. The biology
                underneath is sound, and the change costs nothing.
              </p>
            </aside>
          </div>
        </Band>

        <Band tone="plain" id="iphone" label="iphone">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
            <div className="lg:sticky lg:top-8 lg:self-start">
              <SectionHead id="iphone-h">On iPhone: the deep-red triple-click</SectionHead>
              <p className="mt-3 max-w-prose text-muted">Five steps, once. Then a triple-click of the side button turns the screen red, and another turns it back. On an iPhone with a Home button, triple-click the Home button instead.</p>
              <div className="mt-6 max-w-md">
                <MediaSlot kind="video" title="Watch Steven set it up" length="about 90 seconds" when="Recorded on his own iPhone." />
              </div>
            </div>
            <ol>
              <Step n={1} screen={<DrawnScreen title="Accessibility" rows={['VoiceOver', 'Zoom', 'Display & Text Size', 'Motion']} active={2} />}>
                Open Settings, then Accessibility, then Display &amp; Text Size.
              </Step>
              <Step n={2} screen={<DrawnScreen title="Display & Text Size" rows={['Bold Text', 'Larger Text', 'Colour Filters', 'Reduce White Point']} active={2} toggle />}>
                Scroll to Colour Filters and turn it on.
              </Step>
              <Step n={3} screen={<DrawnScreen title="Colour Filters" rows={['Greyscale', 'Red/Green Filter', 'Blue/Yellow Filter', 'Colour Tint']} active={3} />}>
                Choose Colour Tint, the last option.
              </Step>
              <Step n={4} screen={<DrawnScreen title="Colour Tint" rows={['Intensity  ───────●', 'Hue  ───●────']} active={1} tint />}>
                Slide Intensity all the way up, then drag Hue round until the screen glows deep red.
              </Step>
              <Step n={5} screen={<DrawnScreen title="Accessibility Shortcut" rows={['AssistiveTouch', 'Classic Invert', 'Colour Filters', 'Zoom']} active={2} />}>
                Go back to Accessibility, scroll to the bottom, tap Accessibility Shortcut and tick Colour Filters.
              </Step>
            </ol>
          </div>
        </Band>

        <Band tone="soft" id="day-0-ipad" label="ipad">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12">
            <div className="max-w-prose">
              <SectionHead id="ipad-h">On iPad</SectionHead>
              <p className="mt-3">
                The same five steps. The one difference: on an iPad without a home button, triple-click the top button.
                If your iPad has a home button, triple-click that instead.
              </p>
              <h3 className="mt-8 text-[1.5rem]">Night Shift, for the hours before</h3>
              <p className="mt-2">
                Settings, Display &amp; Brightness, Night Shift. Set it to Scheduled, Sunset to Sunrise, and slide the
                warmth toward More Warm. Night Shift warms the screen every evening by itself; red is the stronger setting.
              </p>
            </div>
            <div className="self-start">
              <MediaSlot kind="video" title="The iPad version" length="about 60 seconds" when="Shows where the top button is." />
            </div>
          </div>
        </Band>

        <Band tone="plain" id="automate" label="auto">
          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            <div className="max-w-prose">
              <SectionHead id="auto-h">Let it run itself</SectionHead>
              <p className="mt-3">This is the part that means you never have to remember.</p>
              <ol className="mt-4 list-decimal space-y-3 pl-5 marker:text-gold">
                <li>Open the Shortcuts app and tap the Automation tab.</li>
                <li>Tap New Automation, then Time of Day. Choose Sunset, Daily, and Run Immediately.</li>
                <li>Add the action Set Colour Filters and set it to On. Tap Done.</li>
                <li>Make a second automation the same way for Sunrise, with Colour Filters set to Off.</li>
              </ol>
              <p className="mt-4 text-muted">Automations stay on the device you make them on, so add them on your iPad as well.</p>
            </div>
            <div id="day-0-guide" className="scroll-mt-4">
              <h3 className="text-[1.5rem]">Or one tap: the two Shortcuts</h3>
              <p className="mt-2 text-muted">Open each on your iPhone or iPad, tap Add Shortcut, then put it on your home screen or in Control Centre.</p>
              <div className="mt-4 grid gap-3">
                <div className="rounded-2xl border border-dashed border-line px-4 py-4">
                  <span className="block font-serif text-[1.3rem] text-ink">Night screen on</span>
                  <span className="block text-[0.9rem] text-muted">Steven&rsquo;s Shortcut link goes here.</span>
                </div>
                <div className="rounded-2xl border border-dashed border-line px-4 py-4">
                  <span className="block font-serif text-[1.3rem] text-ink">Night screen off</span>
                  <span className="block text-[0.9rem] text-muted">Steven&rsquo;s Shortcut link goes here.</span>
                </div>
              </div>
            </div>
          </div>
        </Band>

        <Band tone="soft" id="day-0-android" label="android">
          <SectionHead id="android-h">On Android</SectionHead>
          <p className="mt-3 max-w-prose">
            The videos are iPhone and iPad only, but the same result is there on most Android phones. Menu names differ
            by brand and by software version, so if a name below does not match, search Settings for &ldquo;night light&rdquo; or &ldquo;eye comfort&rdquo;.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {ANDROID.map((a) => (
              <div key={a.brand} className="rounded-2xl border border-line bg-canvas px-5 py-5">
                <h3 className="text-[1.4rem]">{a.brand}</h3>
                <p className="mt-3 text-[0.85rem] text-muted">Warm on a schedule</p>
                <p className="mt-1">{a.schedule}</p>
                <p className="mt-4 text-[0.85rem] text-muted">The one-tap switch</p>
                <p className="mt-1">{a.tap}</p>
              </div>
            ))}
          </div>
        </Band>

        <Band tone="deep" label="room">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-14">
            <div className="max-w-prose">
              <SectionHead id="room-h" tiers={<Tier kind="established" />}>The room, not just the phone</SectionHead>
              <p className="mt-4">
                The phone is the obvious offender, but the overhead light is the bigger one. The clock-setting cells in
                your eye appear to be concentrated in the part of the retina that looks upward, so ceiling lights may
                have the most direct line to your body clock.
              </p>
              <p className="mt-4">
                For the last hour: overhead lights off first, switch to gentle red light or beeswax candlelight, and let
                the whole room go dim and amber.
              </p>
            </div>
            <TonightCard title="Tonight">
              <p>Red screen on, overhead lights off, one low lamp. That is all Day 0 asks.</p>
            </TonightCard>
          </div>
        </Band>

        <NextBand day={0} />
        <ClaimsBox sources={SOURCES} kinds={['established', 'observation']} />
      </article>
    </>
  );
}
