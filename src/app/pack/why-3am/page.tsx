import type { Metadata } from 'next';
import Link from 'next/link';
import { Band, ClaimsBox, SectionHead, OlderMap } from '@/components/Page';
import { PackTop, PackHeader, PackNext, PackFoot, Box, Points, Ground, Fold } from '@/components/Pack';
import { Tier } from '@/components/Tier';
import { NightMap } from '@/components/NightMap';
import { PatternNoticing } from '@/components/PatternNoticing';
import { PATTERNS } from '@/content/patterns';
import { nextPiece } from '@/content/pack';
import { src } from '@/content/sources';
import { ESSAY_007_URL, SLEEP_REVIEW_URL } from '@/content/links';

export const metadata: Metadata = { title: 'Why 3am?' };

const SOURCES = [
  src('stages', 'Deep sleep early in the night, lighter and dreaming sleep later'),
  src('alcohol', 'Alcohol and the second half of the night'),
  src('caffeine', 'How long caffeine lingers'),
  src('temperature', 'A warm room and lighter sleep'),
  src('glucose', 'The body’s rescue response to low blood sugar'),
  src('cbti', 'The learned pattern, and getting up when you cannot sleep'),
  src('above', 'Light from above'),
  src('hun', 'The hun and the Liver hour'),
];

const CHAPTERS = [
  ['#hour', 'Why this hour'],
  ['#causes', 'Four causes'],
  ['#yours', 'Which sounds like yours'],
  ['#do', 'What to do'],
  ['#log', 'Your log'],
];

// The body of each cause, in Steven's words from the Why 3am draft.
const CAUSE_BODY: Record<string, React.ReactNode> = {
  disturbance: (
    <>
      <p>
        Sometimes nothing is hidden at all. Your sleep is lighter in the second half of the night, and something is
        loud enough to lift you over the threshold. Once you are awake, ordinary frustration does the rest.
      </p>
      <p>Things that wake people at this depth of sleep, all of them ordinary:</p>
      <Points items={[
        <><strong className="font-semibold">Room temperature,</strong> particularly a room that is too warm. Core temperature is meant to be at its lowest around now.</>,
        <><strong className="font-semibold">Caffeine.</strong> A morning coffee is largely gone by bedtime; an afternoon one is not. How long caffeine lingers lengthens with age, some medications and your own make-up.</>,
        <><strong className="font-semibold">Alcohol.</strong> It shortens the time it takes to fall asleep, then breaks up the back half of the night as it clears. A very common cause of a reliable 3am wake.</>,
        <><strong className="font-semibold">A full bladder,</strong> especially after evening fluids or alcohol.</>,
        <><strong className="font-semibold">Pets, partners, children, snoring, street noise,</strong> standby lights, a phone lighting up.</>,
        <><strong className="font-semibold">Hormonal change,</strong> the years around menopause in particular, where a hot flush and a 3am wake are often the same event.</>,
        <><strong className="font-semibold">Pain, reflux, itch, restless legs:</strong> anything tolerable while you were busy becomes the loudest thing in the room at 3am.</>,
      ]} />
      <p>
        If this is your cause, the work is unglamorous and effective. Cool the room, move the cat, look at the
        alcohol, black out the window.
      </p>
    </>
  ),
  stress: (
    <>
      <p>
        Cortisol is not the villain it is usually cast as. It is your &ldquo;get up and meet the day&rdquo; hormone,
        and it is meant to begin rising gently in the small hours, so that by the time your alarm goes you have the
        fuel to stand up. Done properly, you sleep straight through the rise.
      </p>
      <p>
        Under sustained pressure, that gentle ramp can become a spike. Think of a dimmer eased up over two hours
        against a floodlight switched on. You sleep through the dimmer. The floodlight wakes you.
      </p>
      <p>What people describe when this is the pattern:</p>
      <Points items={[
        'Awake suddenly and completely: not drifting up, but switched on.',
        'Alert, not groggy. “Tired but wired.”',
        'Heart going, sometimes a slight sweat, sometimes a sense of dread with nothing attached to it.',
        'The mind already three moves deep into a problem, often one that is not urgent.',
        'Awake for an hour or more, and then sleep returns just as the alarm does.',
      ]} />
      <p>
        <strong className="font-semibold">On testing.</strong> A single cortisol reading tells you little here,
        because the issue is timing and shape, not the total amount. Where it is worth looking at all, several samples
        across one day show the curve. Many doctors regard this kind of profiling as unvalidated and will not order
        it, which is a reasonable position. Whether it would change anything is a question for your own doctor.
      </p>
    </>
  ),
  sugar: (
    <>
      <p>
        Your brain runs on glucose and stores almost none of its own, so the body defends overnight blood sugar
        closely. If it drops too far, the response is not subtle: adrenaline and cortisol are released, prompting the
        liver to put stored glucose back into the blood.
      </p>
      <p>
        The rescue works. The side effect is that adrenaline and cortisol are also very good at waking you. The rescue
        arrives, and you come with it.
      </p>
      <p>Common set-ups for this pattern:</p>
      <Points items={[
        'A long gap between the last food and morning: an early, light dinner and nothing after.',
        'Long fasting, or a newly shortened eating window, started while sleep was already fragile.',
        'Very low-carbohydrate eating, particularly in the first weeks, and particularly with heavy training.',
        'The opposite: a large, refined, high-carbohydrate dinner or dessert that spikes and then overshoots a few hours later.',
        'Evening alcohol, which affects the liver’s overnight glucose release and breaks up sleep on its own account.',
        'Hard exercise late in the day without replacing the fuel it used.',
      ]} />
      <p>
        A useful tell: waking hungry, shaky, sweaty or with a headache, and finding that a little food settles you
        back to sleep. So does waking at a very consistent time each night. Metabolism keeps better time than worry
        does.
      </p>
      <p>
        If you have diabetes or take any glucose-lowering medication, overnight lows are a matter for your treating
        doctor, not for experiment. Please raise it with them directly.
      </p>
    </>
  ),
  habit: (
    <>
      <p>
        This is the one almost nobody expects, and it is why a 3am waking can outlast its own cause by months or
        years.
      </p>
      <p>
        The brain is superb at learning patterns, and it does not ask permission. Wake at 3am for six months and the
        brain files the observation: 3am is when we are awake; 3am is thinking time. In effect it begins setting an
        alarm. The original trigger (the stress, the alcohol, the newborn, the shift roster, the illness) may be long
        gone, and the waking continues on momentum alone.
      </p>
      <p>Signs the habit has taken over:</p>
      <Points items={[
        'You wake at almost exactly the same time, night after night, often within a few minutes.',
        'The original stress has genuinely passed, and nothing about the night has changed.',
        'You wake calmly. No pounding heart, simply and completely awake.',
        'You have started to expect it: you think about it going to bed, and check the clock when you surface.',
        'Bed has become a place of vigilance: sleepy on the sofa, alert the moment you lie down.',
      ]} />
      <p>
        Why this is good news: a learned pattern can be unlearned. It is changed not by fixing hormones but by
        changing what happens in the twenty minutes after you wake, which is within your control.
      </p>
    </>
  ),
};

const CAUSE_TIER: Record<string, React.ReactNode> = {
  disturbance: <Tier kind="established" />,
  stress: <><Tier kind="established" /><Tier kind="observation" /></>,
  sugar: <><Tier kind="established" /><Tier kind="observation" /></>,
  habit: <Tier kind="established" />,
};

const GROUND = [
  { what: 'Sleep is lighter in the second half of the night', where: 'Well established. Sleep-stage architecture is one of the most reproducible findings in sleep science.' },
  { what: 'Cortisol rises in the small hours by design', where: 'The pre-waking rise is standard physiology, and chronic stress changes its shape. That a surge is what wakes a particular person is plausible, not proven.' },
  { what: 'A learned pattern keeps long-standing insomnia going', where: 'Well established. It is the basis of cognitive behavioural therapy for insomnia (CBT-I), the best-supported approach to chronic insomnia.' },
  { what: 'Overnight blood-sugar dips wake people', where: 'The rescue response is textbook. How often it explains waking in someone without diabetes is much less certain.' },
  { what: 'The Chinese medicine reading of 1 to 3am', where: 'A long-observed clinical framework, not a laboratory finding. Circadian science does not prove it, and it does not need to in order to be useful.' },
];

export default function Why3am() {
  return (
    <>
      <PackTop image="clock-3am" />
      <article>
        <PackHeader title="Why 3am?" when="This week" lede="Waking in the small hours: what is actually happening, and what helps.">
          <div className="mt-8">
            <Box title="If you read nothing else">
              <Points items={[
                'Nothing magical happens at 3am. By the small hours you have already had most of your deep sleep, so your sleep is naturally lighter, and almost anything can surface you.',
                'The question is rarely “why 3am?” It is what is nudging you at a moment when you are easy to nudge: a stress hormone, a dip in blood sugar, a warm room, a full bladder, a partner, a habit.',
                'Two changes are where I would start for most people: get outside into natural light within an hour of waking, and let the last hour before bed go warm, dim and screen-free. The overhead lights are the ones to switch off first.',
                'If it has been happening for months, part of it is now habit, and habit answers to different handling than physiology. That is good news: it is the most changeable of the four causes.',
              ]} />
            </Box>
          </div>
          <p className="mt-8 max-w-prose">
            This is a companion to the Journal essay{' '}
            <a href={ESSAY_007_URL} className="text-gold">The Hour of the Liver</a>. It is a map, not a test. Nothing
            here is a diagnosis, and you are not meant to recognise yourself in all of it. Most people find one or two
            paragraphs that describe their night almost exactly, and that is usually where the useful work is.
          </p>
          <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
            {CHAPTERS.map(([href, label]) => (
              <a key={href} href={href} className="inline-flex min-h-[var(--rys-touch)] items-center rounded-full border border-line px-4 text-[0.95rem] text-muted no-underline">{label}</a>
            ))}
          </nav>
        </PackHeader>

        <Band tone="soft" id="hour" label="hour">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
            <div className="max-w-prose">
              <SectionHead id="hour-h" tiers={<Tier kind="established" />}>Why the small hours, and not midnight</SectionHead>
              <p className="mt-4">
                A night of sleep is not one uniform state. It has an architecture, and the two halves of the night do
                different jobs.
              </p>
              <p className="mt-4">
                By two to four in the morning you have had most of your deep sleep. What remains is lighter and
                dreamier, and a brain far more open to disturbance than it was three hours earlier.
              </p>
              <p className="mt-4">
                Which reframes the whole question. The problem is not necessarily that something happens at 3am. It is
                that at 3am you are open to things that would not have touched you at midnight. The same small surge of
                a stress hormone, the same slight drop in blood sugar, the same cat on the bed: harmless in deep sleep,
                decisive in light sleep.
              </p>
              <p className="mt-4 font-serif text-[1.35rem] leading-snug text-ink">
                So the useful question is not &ldquo;why this hour?&rdquo; It is: what is the nudge, and can we make
                it smaller?
              </p>
            </div>
            <div>
              <NightMap />
              <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                <div className="bg-canvas px-5 py-4">
                  <h3 className="text-[1.3rem]">The first half</h3>
                  <p className="mt-1 text-[0.95rem]"><span className="text-muted">Mostly</span> deep, slow-wave sleep.</p>
                  <p className="mt-1 text-[0.95rem]"><span className="text-muted">The work</span> physical restoration: tissue repair, growth hormone, the immune system&rsquo;s night shift.</p>
                  <p className="mt-1 text-[0.95rem]"><span className="text-muted">Waking</span> hard to rouse. People sleep through storms in the first two cycles.</p>
                </div>
                <div className="bg-canvas px-5 py-4">
                  <h3 className="text-[1.3rem]">The second half</h3>
                  <p className="mt-1 text-[0.95rem]"><span className="text-muted">Mostly</span> lighter sleep and dreaming (REM) sleep.</p>
                  <p className="mt-1 text-[0.95rem]"><span className="text-muted">The work</span> emotional and memory processing: dreaming, consolidating the day.</p>
                  <p className="mt-1 text-[0.95rem]"><span className="text-muted">Waking</span> easy to rouse. The threshold has dropped a long way.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 max-w-prose">
            <h3 className="text-[1.6rem]">One thing worth knowing first</h3>
            <p className="mt-3">
              Brief wakings are normal. A healthy sleeper surfaces many times a night, at the end of each sleep cycle of
              roughly ninety minutes, turns over, and drops back without ever remembering it. Nobody sleeps like a stone
              for eight hours. That has never been how it works.
            </p>
            <p className="mt-3">
              So what has usually gone wrong is not the waking. It is the staying awake: the twenty minutes that becomes
              ninety, the mind switching on, the clock-checking, the arithmetic about how much sleep is left. Most of
              what follows is aimed at that second part, because that is the part within reach.
            </p>
            <p className="mt-3">
              It also means a night where you woke, rolled over and were asleep again in five minutes is a good night,
              not a failed one. Worth remembering when you fill in the log.
            </p>
          </div>
        </Band>

        <Band tone="plain" id="causes" label="causes">
          <div className="max-w-prose">
            <h2 id="causes-h" className="text-[2rem] lg:text-[2.4rem]">Four common causes</h2>
            <p className="mt-3">
              Most persistent small-hours waking comes down to one of four things, or more often two of them together.
              Read all four; the one that fits will usually announce itself.
            </p>
          </div>
          <div className="mt-8 grid gap-3 lg:grid-cols-2">
            {PATTERNS.map((p) => (
              <Fold key={p.key} title={<>{p.n}. {p.title}</>} hint={p.kicker}>
                <p className="flex flex-wrap gap-x-4 gap-y-1">{CAUSE_TIER[p.key]}</p>
                {CAUSE_BODY[p.key]}
              </Fold>
            ))}
          </div>
        </Band>

        <Band tone="deep" id="yours" label="yours">
          <div className="max-w-prose">
            <h2 id="yours-h" className="text-[2rem] lg:text-[2.4rem]">Which sounds like your nights?</h2>
            <p className="mt-3">
              The detail that tells the four apart is not when you wake but how. Tick the lines you recognise. Do it in
              daylight, not at 3am.
            </p>
          </div>
          <div className="mt-8"><PatternNoticing /></div>
        </Band>

        <Band tone="plain" id="ground" label="ground">
          <h2 id="ground-h" className="text-[2rem]">How firm is the ground under each?</h2>
          <p className="mt-2 max-w-prose text-muted">You are entitled to know which of these are well established and which are not.</p>
          <div className="mt-6"><Ground rows={GROUND} /></div>
        </Band>

        <Band tone="soft" id="older" label="older">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
            <div className="max-w-prose">
              <SectionHead id="older-h" tiers={<><Tier kind="classical" /><Tier kind="synthesis" /></>}>What the older map adds</SectionHead>
              <p className="mt-4">
                Classical Chinese medicine also singles out this window. On the organ clock, 1 to 3am belongs to the
                Liver: the hour of repair, of the blood coming home. The Liver here is not only the organ under the
                right ribs but a whole functional system. It keeps Qi moving smoothly, stores Blood, opens to the eyes,
                and lends us the flexibility to plan and adapt.
              </p>
              <p className="mt-4">
                The classical picture of who wakes in that hour is strikingly specific. When Liver Blood or Liver Yin
                runs thin, the <em>hun</em>, the part of us that dreams, loses its resting place, and the sleeper
                surfaces, wired. Restless sleep, vivid dreams, waking in the small hours, and a particular flavour of
                frustration underneath: the pent charge of Wood under pressure.
              </p>
              <p className="mt-4">
                The classical texts also describe herbal formulas for each of these pictures. I leave their names out
                here on purpose. Which one fits, or whether any does, is chosen for the individual pattern, not the
                symptom, and that is a judgement a page cannot make. Herbal medicines are active, they can interact
                with prescribed medication, and they are not something to buy online on the strength of a page.
              </p>
              <Link href="/pack/organ-clock" className="mt-3 inline-flex min-h-[var(--rys-touch)] items-center text-gold">See the hour on the organ clock</Link>
            </div>
            <OlderMap>
              You do not have to believe one map to use the other. Notice instead that they arrive at the same bedside
              from opposite directions, both describing the wired small-hours waker, worse under stress, common in the
              years around menopause.
            </OlderMap>
          </div>
        </Band>

        <Band tone="plain" id="do" label="do">
          <div className="max-w-prose">
            <h2 id="do-h" className="text-[2rem] lg:text-[2.4rem]">What to do: staged, not stacked</h2>
            <p className="mt-3">
              Please do not try all of this at once. Stacked changes cannot be read: if six things change and the night
              improves, you have learned nothing about your own body. Start with the first block, give it two weeks,
              and only then add from the block that matches your pattern.
            </p>
            <Link href="/pack/planner" className="mt-2 inline-flex min-h-[var(--rys-touch)] items-center text-gold">Open the fortnight planner</Link>
          </div>

          <div id="do-first" className="mt-8 scroll-mt-4 rounded-2xl border border-gold/60 bg-surface px-5 py-6 sm:px-7">
            <h3 className="text-[1.7rem]">Start here: the two that move the most</h3>
            <p className="mt-1 text-muted">These help with all four causes, and they cost nothing.</p>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <div>
                <p className="font-serif text-[1.3rem] leading-snug text-ink">Get outside into natural light within an hour of waking.</p>
                <p className="mt-2">
                  A few minutes under clear sky, ten to twenty under cloud. It must be outdoors: window glass filters
                  out much of what matters, and a bright room is around a hundred lux while a dull morning outside runs
                  into the thousands. Bright light early sets the timing of tonight&rsquo;s sleepiness, and it brings a
                  clean morning rise in cortisol. A curve that rises properly in the morning is one that falls properly
                  at night.
                </p>
              </div>
              <div>
                <p className="font-serif text-[1.3rem] leading-snug text-ink">Let the last hour go warm, dim and screen-free, and switch off the overhead lights first.</p>
                <p className="mt-2">
                  The light-sensing cells that set the body clock appear to be concentrated in the lower part of the
                  retina, which looks upward, so light from above may have the most direct line to the clock. Lamps
                  beat ceiling lights; amber beats cool white; a dimmer room beats a bright one.
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-prose">
              Then <strong className="font-semibold">hold a steady wake time, weekends included.</strong> The body clock
              cares more about regularity than the perfect number of hours, and a steady rise time is also the
              foundation for undoing a learned waking.
            </p>
            <p className="mt-4 max-w-prose">
              If your nights are scattered with an obvious trigger each time, this block and the room are your whole
              job: cool it, darken it, quieten it, and look at the caffeine and the alcohol.
            </p>
          </div>

          <div className="mt-4 grid gap-3">
            <div id="do-stress" className="scroll-mt-4">
              <Fold title="If the stress pattern fits" hint="Sudden, wired, heart going">
                <Points items={[
                  <><strong className="font-semibold">Build a real descent into sleep.</strong> Not a routine on paper but a falling away of stimulation across the last sixty to ninety minutes. Lights down, screens away, nothing that needs a decision. <Link href="/wind-down" className="text-gold">Tonight&rsquo;s wind-down</Link> is built for this.</>,
                  <><strong className="font-semibold">Stop work and email after dinner.</strong> Late problem-solving loads the queue that runs at 3am.</>,
                  <><strong className="font-semibold">Give worry a daytime appointment.</strong> Ten to fifteen minutes, earlier in the day, with a pen: what is bothering me, and what is the next small step.</>,
                  <><strong className="font-semibold">Breathe out longer than you breathe in.</strong> Roughly four in, six to eight out, for a few minutes. A long exhale shifts the nervous system off watch.</>,
                  <><strong className="font-semibold">Move during the day, and not too late.</strong> Hard training in the last few hours before bed keeps the system up when you want it coming down.</>,
                ]} />
              </Fold>
            </div>
            <div id="do-sugar" className="scroll-mt-4">
              <Fold title="If the blood-sugar pattern fits" hint="Hungry, shaky, warm, or the same time nightly">
                <Points items={[
                  <><strong className="font-semibold">Do not go to bed under-fuelled.</strong> If dinner was early or light, a small supper with some protein and fat is reasonable: a little plain yoghurt, a boiled egg, a few nuts, some cheese. A settling, not a meal.</>,
                  <><strong className="font-semibold">Avoid the spike-and-crash dinner.</strong> Protein, fat and fibre alongside the carbohydrate flatten the curve.</>,
                  <><strong className="font-semibold">Pause the big dietary experiment while sleep is broken.</strong> Long fasting windows and very low-carbohydrate eating are not wrong, but adding them to an already broken night makes the picture unreadable.</>,
                  <><strong className="font-semibold">Look honestly at evening alcohol.</strong> Two clear weeks is a fair test. If you drink daily or heavily, do not stop abruptly without your doctor.</>,
                  <><strong className="font-semibold">Refuel after late training.</strong></>,
                  <><strong className="font-semibold">Notice what settles you.</strong> If a little food reliably returns you to sleep within twenty minutes, write it in the log. It is one of the more useful clues there is.</>,
                ]} />
                <p className="text-[0.95rem] text-muted">
                  If you have diabetes or take any glucose-lowering medication, this is for your treating doctor, not
                  for experiment.
                </p>
              </Fold>
            </div>
            <div id="do-habit" className="scroll-mt-4">
              <Fold title="If the habit pattern fits" hint="Same time, calm, cause long gone">
                <Points items={[
                  <><strong className="font-semibold">Do not lie there fighting it.</strong> If you are awake and not drifting off after about twenty minutes, get up. Lying awake in bed is the rehearsal that teaches the brain bed is where we think.</>,
                  <><strong className="font-semibold">Go somewhere else, keep the light warm and low, and be deliberately boring.</strong> A dull book, not a screen. Go back to bed when you feel sleepy, not when you feel you should.</>,
                  <><strong className="font-semibold">Stop checking the clock.</strong> Turn it away. Knowing the time adds arithmetic and dread to a moment that needs neither.</>,
                  <><strong className="font-semibold">Take the drama out of it.</strong> &ldquo;I am awake, my sleep is lighter now, I will be sleepy again shortly&rdquo; is true, and it keeps the wake small.</>,
                  <><strong className="font-semibold">Decline the invitation to think.</strong> The brain has learned that 3am is productive. Declining the meeting, night after night, is how the booking lapses.</>,
                  <><strong className="font-semibold">Hold the wake time even after a bad night,</strong> and go easy on long lie-ins and naps.</>,
                  <><strong className="font-semibold">A caution before the twenty-minute rule.</strong> If you have bipolar disorder or epilepsy, or your work involves driving or machinery, check with your doctor first. Deliberately reducing time in bed is not neutral in those situations.</>,
                  <><strong className="font-semibold">Ask about CBT-I.</strong> Cognitive behavioural therapy for insomnia targets this learned pattern directly and is worth asking your doctor about if the habit is entrenched. <Link href="/pack/getting-help#programs" className="text-gold">Two free Australian programs are listed here.</Link></>,
                ]} />
              </Fold>
            </div>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <Box title="The one thing almost everyone gets wrong">
              <p>
                You wake at 3am and reach for the phone &ldquo;just to check the time&rdquo;, or switch on the bathroom
                light on the way past. In one move you have sent bright, blue-rich light straight to the cells whose
                only job is to answer &ldquo;is it day?&rdquo; You have not just failed to get back to sleep; you have
                told your body clock the night is over.
              </p>
              <p>
                Keep a dim warm lamp or a red night light on the route, leave the phone out of the bedroom, and let
                the dark stay dark.
              </p>
              <Link href="/pack/3am" className="inline-flex min-h-[var(--rys-touch)] items-center text-gold">If the phone is all you have: the 3am card, always red</Link>
            </Box>
            <Box title="When to have it looked at properly" tone="line">
              <p>
                Some waking is not a sleep-habit problem, and the right move is a proper assessment, not more of this
                page. Bring this up with your primary care provider if you have any of these:
              </p>
              <Points items={[
                'Snoring, gasping, choking or pauses in breathing that someone has noticed, or waking unrefreshed however long you were in bed.',
                <><strong className="font-semibold">Waking with chest pain or pressure. That is urgent: seek medical care straight away.</strong></>,
                'Drenching night sweats, palpitations, waking short of breath, or getting up to pass urine more than once or twice a night.',
                'Low mood, loss of interest, or early waking with a heavy, flat feeling.',
                'Waking that began with a new medication, a dose change or a new supplement. Take the list to your prescriber or pharmacist before changing anything yourself.',
                'Diabetes or glucose-lowering medication, with suspected overnight lows.',
                'Months of broken nights with your days suffering: driving, work, mood, safety.',
              ]} />
              <Link href="/pack/getting-help" className="inline-flex min-h-[var(--rys-touch)] items-center text-gold">What to expect, and where to go</Link>
            </Box>
          </div>
        </Band>

        <Band tone="soft" id="log" label="log">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="max-w-prose">
              <h2 id="log-h" className="text-[2rem] lg:text-[2.4rem]">Two weeks of noticing</h2>
              <p className="mt-3">
                The log is the part that turns guesswork into a pattern, so please do not skip it. Fill it in in the
                morning, not at 3am. Rough is fine; guessed times are fine. You are looking for the shape of a pattern,
                not precision.
              </p>
              <p className="mt-3">
                Two weeks is usually enough for a pattern to show, and one column matters most: not just when you woke,
                but how. Sudden and wired points one way; hungry and shaky another; calm and simply awake a third.
              </p>
              <p className="mt-3">
                In the notes, put anything unusual: alcohol, a late or missed dinner, a hard training session, an
                argument, a deadline, illness, travel, a hot night, a change in medication. The answer often hides
                there.
              </p>
              <Link href="/log" className="rys-primary mt-5 inline-flex min-h-[3rem] items-center rounded-full bg-ink px-7 text-canvas no-underline">Open the two-week log</Link>
              <p className="mt-3 text-[0.9rem] text-muted">It is the same log as the free reset, kept on this device. If you started it there, carry on.</p>
            </div>
            <Box title="Reading your own log">
              <Points items={[
                <><strong className="font-semibold">Almost the same time every night, waking calmly (C):</strong> look hard at the habit pattern, and at anything rhythmic such as blood sugar.</>,
                <><strong className="font-semibold">Sudden, wired, heart going, slow to settle (W):</strong> look at the stress pattern, and at the two hours before bed.</>,
                <><strong className="font-semibold">Hungry, shaky or sweaty, and food settles it (H):</strong> look at the blood-sugar pattern and the timing of your last meal.</>,
                <><strong className="font-semibold">Scattered times, an obvious trigger each night, easy return to sleep (D):</strong> ordinary light sleep meeting an ordinary disturbance. Fix the room, not the body.</>,
                <><strong className="font-semibold">No morning light on most days:</strong> start there before concluding anything else. It changes the shape of the whole curve.</>,
              ]} />
            </Box>
          </div>
        </Band>

        <Band tone="deep" label="last">
          <div className="mx-auto max-w-prose text-center">
            <h2 id="last-h" className="sr-only">One last thing</h2>
            <p className="font-serif text-[1.5rem] leading-snug text-ink">
              For all of evolutionary time the body could count on the world going dark, reliably, for a third of
              every rotation, and on certain quiet work getting done in that dark. In a century we have made darkness
              optional.
            </p>
            <p className="mt-5">
              Waking at 3am is very often not a fault in you. It is a body doing what it was built to do, in
              conditions it was never built for.
            </p>
            <p className="mt-5 text-muted">
              If you would like to read your log with me,{' '}
              {SLEEP_REVIEW_URL ? <a href={SLEEP_REVIEW_URL} className="text-gold">bring it to a sleep review</a> : 'bring it to a sleep review. The details are in your emails'}.
            </p>
          </div>
        </Band>

        <PackNext next={nextPiece('why-3am')} />
        <ClaimsBox sources={SOURCES} kinds={['established', 'classical', 'observation', 'synthesis']} safety={false} />
        <PackFoot />
      </article>
    </>
  );
}
