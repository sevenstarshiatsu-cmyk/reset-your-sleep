import type { Metadata } from 'next';
import { Band, ClaimsBox, SectionHead } from '@/components/Page';
import { PackTop, PackHeader, PackNext, PackFoot, Box, Points } from '@/components/Pack';
import { Tier } from '@/components/Tier';
import { S, src } from '@/content/sources';

export const metadata: Metadata = { title: 'When to get help, and where' };

const SOURCES = [
  src('cbti', 'CBT-I as the best-supported approach to long-standing insomnia'),
  src('thisWayUp', 'THIS WAY UP Insomnia Program'),
  src('mindspot', 'MindSpot Sleep Course'),
  src('sleepStudy', 'What a sleep study is, at home or in a laboratory'),
  src('snoring', 'Snoring and sleep apnoea'),
];

export default function GettingHelp() {
  return (
    <>
      <PackTop image="ocean-sunrise" />
      <article>
        <PackHeader
          title="When to get help, and where"
          when="If the nights stay hard"
          lede="Sleep habits have limits. Some nights need a proper assessment, and knowing which is part of looking after yourself."
        >
          <div className="mt-8">
            <Box title="First, the urgent ones">
              <p>
                Waking with chest pain or pressure, or struggling to breathe, is not a sleep problem. Seek medical
                care straight away. In Australia, call 000.
              </p>
              <p>
                If the nights have brought you to thoughts of harming yourself, please speak to someone now. In
                Australia, Lifeline is on 13 11 14 at any hour.
              </p>
            </Box>
          </div>
        </PackHeader>

        <Band tone="soft" id="signs" label="signs">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHead id="signs-h" tiers={<Tier kind="established" />}>Signs worth a proper assessment</SectionHead>
              <p className="mt-4 max-w-prose">Bring this up with your primary care provider if you have any of these.</p>
            </div>
            <Points items={[
              'Snoring, gasping, choking or pauses in breathing, or waking unrefreshed however long you slept.',
              'Sleepiness that affects driving or safety.',
              'Early waking with low mood, heaviness or loss of interest.',
              'Insomnia that persists after a month or more of doing the basics well.',
              'A new medication, dose change or supplement that coincided with the change in your sleep.',
              'Recurrent night sweats, palpitations, or waking short of breath.',
              'Legs that will not keep still in the evening, or acting out dreams in your sleep.',
            ]} />
          </div>
        </Band>

        <Band tone="plain" id="study" label="study">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHead id="study-h" tiers={<Tier kind="established" />}>What a sleep study is</SectionHead>
              <div className="mt-4 max-w-prose space-y-3">
                <p>
                  A sleep study records what your body does across a night: breathing, oxygen level, heart rate,
                  movement and, in the fuller versions, brain activity. Its commonest use is to look for obstructive
                  sleep apnoea, where the airway narrows or closes during sleep.
                </p>
                <p>
                  It can be done in a sleep laboratory or, for many people, at home with a small set of sensors you
                  wear for one night. Your doctor decides which suits, and makes the referral.
                </p>
              </div>
            </div>
            <Box title="What to take to the appointment" tone="line">
              <Points items={[
                <>Two weeks of <a href="/log" className="text-gold">your sleep log</a>, printed or on your phone.</>,
                'What a bed partner has noticed: snoring, pauses, restlessness.',
                'Everything you take, prescribed or not, herbal included.',
                'How sleepy you are in the day, and whether it has affected driving.',
              ]} />
            </Box>
          </div>
        </Band>

        <Band tone="soft" id="programs" label="programs">
          <SectionHead id="programs-h" tiers={<Tier kind="established" />}>CBT-I, and two free ways to do it</SectionHead>
          <div className="mt-4 max-w-prose space-y-3">
            <p>
              Cognitive behavioural therapy for insomnia, CBT-I, is the best-supported approach to insomnia that has
              gone on for months. It is not the same thing as sleep habits. It is a structured course that retrains
              the link between bed and sleep, and it is what sleep specialists reach for first.
            </p>
            <p>Two Australian programs deliver it online at no cost. I have no connection with either.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-canvas px-5 py-5">
              <h3 className="text-[1.5rem]">THIS WAY UP: Insomnia Program</h3>
              <p className="mt-2">Four online lessons from St Vincent&rsquo;s Hospital Sydney. Free, done at your own pace.</p>
              <a href={S.thisWayUp.href} rel="noreferrer" className="mt-2 inline-flex min-h-[var(--rys-touch)] items-center text-gold">Open the program</a>
            </div>
            <div className="rounded-2xl border border-line bg-canvas px-5 py-5">
              <h3 className="text-[1.5rem]">MindSpot: the Sleep Course</h3>
              <p className="mt-2">An eight-week online course, free for adults in Australia.</p>
              <a href={S.mindspot.href} rel="noreferrer" className="mt-2 inline-flex min-h-[var(--rys-touch)] items-center text-gold">Read about the course</a>
            </div>
          </div>
          <p className="mt-6 max-w-prose text-[0.9rem] text-muted">
            Details checked 22 December 2026. Programs change, so confirm on their own pages. Outside Australia, ask
            your doctor about CBT-I where you live.
          </p>
        </Band>

        <PackNext next={{ href: '/pack', label: 'Back to the Full Pack' }} />
        <ClaimsBox sources={SOURCES} kinds={['established']} safety={false} />
        <PackFoot />
      </article>
    </>
  );
}
