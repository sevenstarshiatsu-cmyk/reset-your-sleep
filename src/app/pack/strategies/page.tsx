import type { Metadata } from 'next';
import type React from 'react';
import Link from 'next/link';
import { Band, ClaimsBox, SectionHead } from '@/components/Page';
import { PackTop, PackHeader, PackNext, PackFoot, Box, Points, Ground } from '@/components/Pack';
import { Tier } from '@/components/Tier';
import { PickTwo } from '@/components/PickTwo';
import { nextPiece } from '@/content/pack';
import { src } from '@/content/sources';
import { ESSAY_010_URL } from '@/content/links';

export const metadata: Metadata = { title: 'Sleep Hygiene and Behavioural Strategies' };

const SOURCES = [
  src('berson', 'The light-sensing cells that set the clock, identified in 2002'),
  src('melanopsin', 'Their sensitivity to blue light near 480 nanometres, and why brightness and clock signal differ'),
  src('above', 'Light from above'),
  src('ereaders', 'Evening screens and later sleep'),
  src('glucose', 'The body’s rescue response to low blood sugar'),
  src('glycogen', 'The liver’s fuel store falls overnight'),
  src('honeyTrial', 'Honey before bed: a trial registered, no result yet'),
  src('temperature', 'Room temperature and sleep'),
  src('bath', 'A warm bath or shower one to two hours before bed'),
  src('writing', 'Writing a to-do list before bed'),
  src('cbti', 'Steady wake time, and getting up when awake'),
  src('caffeine', 'Caffeine in the afternoon'),
  src('alcohol', 'Alcohol and the second half of the night'),
];

const CHAPTERS = [
  ['#menu', 'Pick two'],
  ['#light', 'Evening light'],
  ['#sugar', 'Blood sugar'],
  ['#cool', 'Temperature'],
  ['#thoughts', 'Racing thoughts'],
  ['#morning', 'Morning light'],
  ['#ground', 'The evidence'],
];

const B = ({ children }: { children: React.ReactNode }) => <strong className="font-semibold">{children}</strong>;

/** The three-part shape every section shares. */
function Part({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[1.5rem]">{label}</h3>
      <div className="mt-3 max-w-prose space-y-3">{children}</div>
    </div>
  );
}

export default function Strategies() {
  return (
    <>
      <PackTop image="linen-window" />
      <article>
        <PackHeader
          title="Sleep Hygiene and Behavioural Strategies"
          when="Next week"
          lede="The practical layer. Why 3am explains the causes; this one is the doing."
        >
          <div className="mt-8">
            <Box title="If you read nothing else">
              <p>
                Morning light outdoors and a dark, cool, screen-free last hour carry most of the weight. Everything
                else is refinement. On a bad week, hold those two.
              </p>
            </Box>
          </div>
          <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
            {CHAPTERS.map(([href, label]) => (
              <a key={href} href={href} className="inline-flex min-h-[var(--rys-touch)] items-center rounded-full border border-line px-4 text-[0.95rem] text-ink no-underline">{label}</a>
            ))}
          </nav>
        </PackHeader>

        <Band tone="soft" id="menu" label="menu">
          <SectionHead id="menu-h">A menu, not a contract</SectionHead>
          <p className="mt-4 max-w-prose">
            Trying all of these from tonight is the surest way to drop the lot by Friday, and it turns sleep into one
            more performance to be assessed, which is itself arousing. Choose two. Hold them for a fortnight. Then
            add. A night where you woke, rolled over and slept again is a good night, not a failed one.
          </p>
          <div className="mt-8"><PickTwo /></div>
        </Band>

        <Band tone="plain" id="light" label="light">
          <SectionHead id="light-h" tiers={<Tier kind="established" />}>1. Less blue light in the evening</SectionHead>
          <p className="mt-4 max-w-prose">
            Of everything on the menu, this has the clearest mechanism, and it is the one most people think they have
            dealt with because they turned on night mode.
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <Part label="What is happening">
              <p>
                Your retina has a third kind of light-sensing cell, identified only in 2002 and not much interested in
                images. These cells carry a pigment called melanopsin, run a private line to the body&rsquo;s master
                clock, and have one job: to answer, on the body&rsquo;s behalf, <em>is it day?</em>
              </p>
              <p>
                They are most sensitive to blue light, around 480 nanometres: the blue of a midday sky and, not by
                coincidence, of the screen you are probably holding. Green light moves them less, and deep red barely
                at all, even when bright.
              </p>
              <p>
                Two details rarely make the lists. First, this pathway does not adapt the way your vision does. Your
                eyes get used to a bright room in seconds; the clock does not shrug it off so easily. Second,
                &ldquo;just dim the lights&rdquo; is only half an instruction. How bright a light looks and how
                strongly it signals &ldquo;day&rdquo; to the clock are not the same thing. A cool-white globe can send
                a much stronger clock signal than a warm one that looks equally bright.
              </p>
            </Part>
            <Part label="What to do, in order of leverage">
              <Points items={[
                <><B>Switch off the overhead lights first.</B> The clock-setting cells appear to respond most to light landing on the lower half of the retina, which looks upward, so light from above may have the most direct line to the clock. Lamps at table height, shaded, are a different proposition.</>,
                <><B>Go warm and low.</B> Amber globes, dimmers, firelight: the evening light the body was built for. Never leave a candle burning in a bedroom, or unattended anywhere.</>,
                <><B>Cut evening screen time before you tune it.</B> This is the bigger lever by some distance. An hour without screens beats two hours of screens with clever filters.</>,
                <><B>Then use the screen filters,</B> scheduled for sunset so you do not have to remember. Turn the brightness down too: the filter changes the colour, not the intensity. <Link href="/day-0" className="text-gold">The setup in the free reset</Link> does exactly this.</>,
                <><B>Amber glasses help at the margins.</B> A useful backstop when a late screen cannot be avoided, a poor substitute for putting the small sun down.</>,
                <><B>Watch the sneaky sources.</B> A bathroom ceiling light at 3am, a bright fridge, a standby light, a partner&rsquo;s laptop, a phone lighting up on the pillow.</>,
              ]} />
            </Part>
          </div>
          <div className="mt-10">
            <Box title="A note on honesty" tone="line">
              <p>
                There is a whole industry selling the evening back to us: glasses, globes, apps, a wearable that
                scores your night. Some of it works. But it quietly turns light into one more input to optimise. The
                instruction underneath is older and simpler: honour the dusk.
              </p>
            </Box>
          </div>
        </Band>

        <Band tone="soft" id="sugar" label="sugar">
          <SectionHead id="sugar-h" tiers={<><Tier kind="established" /><Tier kind="observation" /></>}>2. Steadier overnight blood sugar</SectionHead>
          <p className="mt-4 max-w-prose">
            This one is conditional. It is worth trying if the pattern fits, and close to pointless if it does not.
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-10">
              <Part label="When to suspect it">
                <Points items={[
                  'Waking hungry, shaky, sweaty, or with a headache.',
                  'Waking at a very consistent time each night.',
                  'A small amount of food settles you back to sleep within about twenty minutes.',
                  'An early, light dinner and nothing after.',
                  'A recent change: a new fasting window, much less carbohydrate, a new training load.',
                  'Or the opposite: a large refined-carbohydrate dinner or sweet dessert, then a crash a few hours later.',
                ]} />
              </Part>
              <Part label="Why a small supper can help">
                <p>
                  Your brain runs on glucose and stores almost none, so the body defends overnight blood sugar
                  closely. If it falls too far, adrenaline and cortisol are released to bring it back up, and those
                  are also the two hormones most able to wake you.
                </p>
                <p>
                  A small supper with protein and fat digests slowly and gives a steadier overnight supply, so the
                  emergency is less likely to be called. Protein and fat, not sugar: a sweet snack spikes and then
                  drops you into the dip you were trying to avoid.
                </p>
              </Part>
            </div>
            <div className="space-y-8">
              <Part label="In practice">
                <Points items={[
                  'A little plain full-fat yoghurt, perhaps with a few nuts or seeds.',
                  'A boiled egg, or some cheese with an oatcake.',
                  'A handful of nuts.',
                  'Nut butter on a small piece of wholegrain toast or a slice of apple.',
                  'A few spoonfuls of last night’s dinner. There is nothing special about “snack” foods.',
                ]} />
                <p>
                  One to two hours before bed, and genuinely small. A large late meal brings its own problems: reflux,
                  a warmer body, and digestion competing with sleep.
                </p>
                <p>
                  Treat it as an experiment. Try it for five to seven nights and note what happens in{' '}
                  <Link href="/log" className="text-gold">your log</Link>. If nothing changes, the cause is probably
                  elsewhere and you can stop.
                </p>
              </Part>
              <Box title="Before you experiment with food or alcohol at night">
                <Points items={[
                  <><B>Diabetes or any glucose-lowering medication:</B> suspected overnight lows are for your treating doctor, not for experiment. Raise it with them before changing anything.</>,
                  <><B>Reflux:</B> late food can worsen it. Keep the supper small and early, and stay upright for a while after.</>,
                  <><B>Kidney disease, or a condition where protein is being managed:</B> check with your doctor or dietitian first.</>,
                  <><B>The alcohol trial:</B> if you drink daily or heavily, do not stop abruptly. That is something to plan with your doctor.</>,
                  'Recurrent night sweats, palpitations, or waking short of breath need assessment in their own right, whatever food does.',
                ]} />
              </Box>
            </div>
          </div>
          <div id="honey" className="mt-10 scroll-mt-4">
            <Box title="What about a spoonful of honey?" tone="line">
              <p>
                This section has just steered you away from sweet snacks, so the old remedy deserves a straight answer.
                The case for it is the liver, which draws down its store of fuel overnight. Honey is mostly glucose and
                fructose, and the liver can use both to restock.
              </p>
              <p>
                The case against is arithmetic. A teaspoon is about six grams of sugar, a small fraction of what the
                liver holds, and it is used within hours. A top-up, not a refill. Whether it changes anyone&rsquo;s
                sleep has not been properly tested.
              </p>
              <p>
                So the supper comes first. If you would like to try honey, make it a separate experiment: a week of
                ordinary nights in <Link href="/log" className="text-gold">your log</Link>, then a week with one
                teaspoon before you brush your teeth, and nothing else changed. If nothing shifts, stop there; more
                sugar is not a better test. The cautions above apply here too, diabetes first among them, and honey is
                never for babies under twelve months.
              </p>
              <p><Tier kind="contested" /></p>
              {ESSAY_010_URL ? <p><a href={ESSAY_010_URL} className="text-gold">Read the essay, &ldquo;A Spoonful Before Sleep&rdquo;</a></p> : null}
            </Box>
          </div>
        </Band>

        <Band tone="plain" id="cool" label="cool">
          <SectionHead id="cool-h" tiers={<Tier kind="established" />}>3. The right bedroom temperature</SectionHead>
          <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <Part label="What is happening">
              <p>
                The least glamorous item on the list, and one of the most reliable. Sleep begins with a fall in core
                body temperature, and that fall helps keep you asleep.
              </p>
              <p>
                So a warm room is not only uncomfortable; it works against the mechanism. Even a modest rise in core
                temperature can lighten sleep or wake you, and the body&rsquo;s temperature low point falls in exactly
                the small-hours window when you are easiest to wake.
              </p>
              <p>
                In the years around menopause, temperature is often the whole story. Cool room, layered bedding, a
                cool flannel and water within reach, and a plan decided in daylight, not at 3am.
              </p>
            </Part>
            <Part label="What to aim for">
              <p>Around 18 to 20 °C suits most people, and cooler suits many.</p>
              <Points items={[
                <><B>Cool the room, not just yourself.</B> A fan, an open window, cross-ventilation, or air conditioning on a timer. In a humid summer this is the difference between a night and a series of naps.</>,
                <><B>Breathable bedding.</B> Cotton, linen, wool, in layers you can shed at 3am without getting up.</>,
                <><B>A warm bath or shower one to two hours before bed</B> works by a pleasing paradox: warming the skin sends blood to the surface, which then sheds heat and speeds the drop in core temperature.</>,
                <><B>Warm hands and feet, cool core.</B> Socks in winter are not a contradiction. Warm hands and feet are how the core sheds heat.</>,
                <><B>Separate quilts</B> if you and your partner run at different temperatures. Unromantic, transformative.</>,
                <><B>Cooling mattress toppers</B> help some people, particularly with night sweats or a warmer partner. They are expensive and the independent evidence is thin.</>,
              ]} />
            </Part>
          </div>
        </Band>

        <Band tone="soft" id="thoughts" label="thoughts">
          <SectionHead id="thoughts-h" tiers={<Tier kind="established" />}>4. Somewhere for racing thoughts to go</SectionHead>
          <div className="mt-4 max-w-prose space-y-3">
            <p>
              If your mind starts solving problems overnight, the aim is not to stop it thinking. It is to do the
              thinking earlier, on purpose, on paper, so that at 3am there is nothing urgent left unfiled.
            </p>
            <p>
              An unfinished task keeps a small claim on your attention. Writing it down, with the next step, seems to
              release that claim: the worry becomes an item on a list.
            </p>
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <Part label="The better version: early in the evening">
              <p>
                Ten to fifteen minutes of planned worry in the early evening is one of the most useful things here.
                Two columns: what is bothering me, and the next small step. Not solutions, next steps. Then close the
                book. You have given the thinking an appointment, which stops it arriving by ambush.
              </p>
              <Points items={[
                <><B>Keep it early,</B> not in bed and not in the last half hour.</>,
                <><B>Include what you cannot solve.</B> &ldquo;Nothing I can do before Thursday&rdquo; is a resolution of sorts.</>,
                <><B>Keep a running &ldquo;parked&rdquo; list,</B> and look at it once a week. You will see how many 3am emergencies sorted themselves out.</>,
              ]} />
            </Part>
            <Part label="The bedside notebook">
              <Points items={[
                <><B>Paper and pen, not the phone.</B></>,
                <><B>Two lines, not two pages.</B> The thought, and the next small step. &ldquo;Ring the insurer. Tomorrow, after nine.&rdquo; Then put the pen down.</>,
                <><B>No overhead light.</B> A dim warm lamp or a red night light.</>,
                <><B>Do not read it back.</B> The point was putting it down.</>,
                <><B>Everything counts,</B> the bright idea as much as the worry.</>,
              ]} />
              <p>
                If the thoughts come anyway, the handling is the same as for any small-hours waking. Not drifting off
                after about twenty minutes? Get up, warm low light, somewhere other than the bed, something dull.
                Return when sleepy. No clock, no arithmetic. <Link href="/pack/3am" className="text-gold">The 3am card</Link> says
                it on one screen.
              </p>
            </Part>
          </div>
        </Band>

        <Band tone="plain" id="morning" label="morning">
          <SectionHead id="morning-h" tiers={<Tier kind="established" />}>5. Morning light, and evening light</SectionHead>
          <p className="mt-4 max-w-prose">
            If dusk is a door swinging closed, dawn is the same door thrown open, and the light in your first hour
            awake is arguably the most important you will meet all day. It is also free, which may be why we resist
            it.
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-10">
              <Part label="What morning light does">
                <Points items={[
                  <><B>Sets the clock.</B> Bright light early sets the timing of tonight&rsquo;s sleepiness, many hours later. Miss it and the whole rhythm drifts later.</>,
                  <><B>Lifts the morning fog</B> sooner.</>,
                  <><B>Helps the cortisol curve.</B> A crisp early rise lifts you into the day and, by rising properly, falls properly by night.</>,
                ]} />
              </Part>
              <Part label="The other end of the day">
                <p>
                  Sunset light reinforces the same rhythm from the far side. As the sun drops, the light warms and
                  fades, and the eye reads both as a plain statement that the day is ending. Ten minutes outside near
                  sunset adds a second anchor, not a second chore. Then let the evening follow the sun down: warm,
                  low, dim, darker. Which is where the menu began.
                </p>
              </Part>
            </div>
            <Part label="The dose">
              <Points items={[
                <><B>A few minutes under clear sky; ten to twenty under cloud.</B> Longer on a dark winter morning.</>,
                <><B>In the first hour after waking.</B> Sooner beats longer.</>,
                <><B>Outdoors.</B> Window glass and distance from the window cut the light far more than it looks. A bright room is in the hundreds of lux; a dull morning outside runs into the thousands.</>,
                <><B>Do not look at the sun,</B> and leave the sunglasses off for those few minutes. Ordinary glasses and contact lenses are fine. Normal sun protection applies for the rest of the day.</>,
                <><B>Attach it to something you already do:</B> the first coffee on the step, the dog, the bins.</>,
                <><B>If your mornings are genuinely dark</B> (winter, shift work, a dark flat), a 10,000 lux light box for twenty to thirty minutes after waking is the usual substitute. Check with your doctor first, particularly with any history of bipolar illness or eye disease, or a medication that makes you sensitive to light.</>,
              ]} />
              <p>
                <Link href="/morning-light" className="text-gold">The morning light page</Link> has a timer and the
                light levels drawn out.
              </p>
            </Part>
          </div>
        </Band>

        <Band tone="soft" id="ground" label="ground">
          <SectionHead id="ground-h">How firm is the ground under each?</SectionHead>
          <div className="mt-6">
            <Ground rows={[
              { what: 'Morning light outdoors sets the clock', where: 'Well established. Light is the main time cue for the human clock. The highest-yield, lowest-cost item here.' },
              { what: 'Evening blue-rich light delays sleep', where: 'Well established, including with ordinary screens.' },
              { what: 'A cool room and a falling core temperature support sleep', where: 'Standard physiology; a warm bath before bed has been studied directly and holds up.' },
              { what: 'Steady wake time, and getting up when awake', where: 'The core of CBT-I, the best-supported approach to chronic insomnia.' },
              { what: 'Writing worries down before bed', where: 'Small trials support it, especially to-do lists. Real but modest.' },
              { what: 'Amber glasses', where: 'They reduce the clock signal from screens; several small trials are positive. Smaller effect than simply using screens less.' },
              { what: 'A protein-and-fat supper for night waking', where: 'The rescue response is textbook. Whether a snack fixes a given person’s waking is much less studied. A personal experiment.' },
              { what: 'A spoonful of honey before bed', where: 'The liver’s overnight drawdown is well measured. That honey changes sleep is not: one university trial is registered, and we found no published result.' },
              { what: 'Cooling toppers and sleep-tracking wearables', where: 'Helpful for some. Independent evidence is thin, and tracking can itself become a source of worry.' },
            ]} />
          </div>
        </Band>

        <Band tone="plain" id="limits" label="limits">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHead id="limits-h">Sleep habits have limits</SectionHead>
              <div className="mt-4 max-w-prose space-y-3">
                <p>
                  Some sleep problems will not respond to anything on this page and need a proper assessment.{' '}
                  <Link href="/pack/getting-help" className="text-gold">When to get help, and where</Link> sets out the
                  signs, and the free programs that teach CBT-I, which is not the same thing as sleep habits.
                </p>
                <p>
                  And if any of this has become another source of pressure, simplify. Fewer things, held gently, beat
                  more things held anxiously.
                </p>
              </div>
            </div>
            <div className="max-w-prose space-y-3 font-serif text-[1.3rem] leading-snug text-ink">
              <p>
                None of this asks you to engineer your evenings. It asks something smaller and harder: let morning be
                morning and the dark be genuinely dark. The body knows what to do with the night. Mostly it needs us
                to stop interrupting.
              </p>
              <p>Pick two. Give them a fortnight.</p>
            </div>
          </div>
        </Band>

        <PackNext next={nextPiece('strategies')} />
        <ClaimsBox sources={SOURCES} kinds={['established', 'observation', 'contested']} />
        <PackFoot />
      </article>
    </>
  );
}
