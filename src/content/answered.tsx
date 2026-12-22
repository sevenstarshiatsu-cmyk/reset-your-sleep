import type React from 'react';
import Link from 'next/link';
import type { TierKind } from '@/components/Tier';

export type QA = { id: string; q: string; tiers: TierKind[]; a: React.ReactNode; draft?: boolean };

const L = ({ href, children }: { href: string; children: React.ReactNode }) => <Link href={href} className="text-gold">{children}</Link>;

// Steven's twelve, in the order he is asked them.
export const ANSWERS: QA[] = [
  {
    id: 'three-am', q: 'Why do I keep waking at 3am?', tiers: ['established', 'classical'],
    a: (<>
      <p>Sleep is lighter in the second half of the night. By the small hours you have had most of your deep sleep, so a smaller nudge is enough to wake you: a warm room, a dip in blood sugar, a stress hormone arriving early, or a habit the brain has learned. <L href="/pack/why-3am">Why 3am</L> walks through all four.</p>
      <p>Chinese medicine notices the same window from the other side. On the organ clock, 1 to 3am belongs to the Liver, and the classical picture of the person who wakes then is wired, restless and worse under strain. Two maps, one hour.</p>
    </>),
  },
  {
    id: 'exhausted', q: 'Why can’t I fall asleep even when I am exhausted?', tiers: ['established', 'observation'],
    a: (<>
      <p>Because tired and sleepy are different things. Tiredness is the body asking for rest; sleepiness is the body clock agreeing to provide it. Bright evening light, especially from screens and ceiling lights, pushes the clock later, so you can be deeply tired while the clock still says it is afternoon. People call it tired but wired, and it is exactly that.</p>
      <p>The body will not be argued into sleep, but it can be invited: warm the screen, lower the lights, and let <L href="/wind-down">the wind-down</L> do the handover.</p>
    </>),
  },
  {
    id: 'eight-hours', q: 'Is eight hours a rule?', tiers: ['established', 'observation'],
    a: (<>
      <p>No. It is an average that got promoted to a law. Most adults do best on roughly seven to nine hours, and need varies between people and across a life. I have seen more distress from chasing a number than from quietly sleeping seven.</p>
      <p>The better questions: do you usually wake restored, and does sleepiness arrive at a reasonable hour of the evening? If yes and yes, your number is your number.</p>
    </>),
  },
  {
    id: 'racing', q: 'Why does my mind start racing the moment I lie down?', tiers: ['observation', 'established'],
    a: (<>
      <p>Because it is the first silence you have given it all day. The mind is not malfunctioning; it is queuing. Everything postponed since breakfast has been waiting for a quiet room.</p>
      <p>What helps is giving the day somewhere else to finish: ten minutes with paper, not a screen, in the early evening. Write down what is circling and the next small step. Not to solve it, only to put it down. <L href="/pack/strategies#thoughts">The strategies, section 4</L>, has the method, and <L href="/pack/listen">the meditation in this pack</L> is built for the handover that follows.</p>
    </>),
  },
  {
    id: 'nightcap', q: 'Does a nightcap help me sleep?', tiers: ['established'],
    a: (<>
      <p>It helps you fall asleep and then charges for it. Alcohol is sedating on the way down, but as it clears a few hours later, sleep becomes lighter and more broken, and the dreaming sleep of the second half of the night suffers most.</p>
      <p>Which, you may notice, lands you at around 3am. I do not tell people never. I tell them to notice the arithmetic. If you drink daily or heavily, plan any change with your doctor; do not stop abruptly.</p>
    </>),
  },
  {
    id: 'take', q: 'Is there something I can take?', tiers: ['established', 'observation'],
    a: (<>
      <p>It is the question I am asked most after the light is fixed, and the honest answer has three parts.</p>
      <p><strong className="font-semibold">Light first.</strong> The body already makes its own darkness signal every evening. A ceiling light at ten at night or a phone in the hand at eleven holds it back. Before buying anything, stop cancelling the signal you already have. That costs nothing.</p>
      <p><strong className="font-semibold">One thing, for one reason.</strong> If you do try something, try one thing at a time, for a reason you can name, and watch what changes. Six things at once is a good way to spend money and learn nothing.</p>
      <p><strong className="font-semibold">Your picture is individual.</strong> What suits one sleeper can be wrong for another, and some products interact with medications. If you take any medication or have a health condition, bring this up with your primary care provider before you add anything.</p>
      <p>The longer answer, with the evidence for what you will see discussed, is in <L href="/pack/supplements">Is there something I can take?</L></p>
    </>),
  },
  {
    id: 'napping', q: 'Is napping good or bad?', tiers: ['established', 'observation'],
    a: (<>
      <p>It depends what job the nap is doing. A short rest in the early afternoon sits inside a natural dip in alertness, and whole cultures have built their afternoons around it. Twenty minutes or so, before about 3pm, is restoration.</p>
      <p>A long nap, or a late one, is a loan against the night: it spends the sleep pressure the night needed. And a nap that has become compulsory is worth being curious about. If your nights are broken, try a fortnight without it and see what returns.</p>
    </>),
  },
  {
    id: 'older', q: 'Why do I sleep worse as I get older?', tiers: ['established', 'observation'],
    a: (<>
      <p>Some of it is architecture. Deep sleep thins with the decades, the body clock tends to drift earlier, and waking comes more easily. That much is physiology.</p>
      <p>But some of what gets blamed on age is pattern: we move less, see less daylight, and our days lose the contrast the clock feeds on. Those are habits wearing age as a disguise. More morning light, more movement, more reason to be genuinely tired by evening. The years you cannot negotiate with; the light you can.</p>
    </>),
  },
  {
    id: 'waking', q: 'Is waking in the night always a problem?', tiers: ['established', 'observation', 'contested'],
    a: (<>
      <p>No, and this surprises people. Everyone surfaces briefly between sleep cycles, several times a night, and most of those wakings are never remembered. Historians have also found accounts of people in some pre-industrial societies sleeping in two stretches with a quiet hour between, though how common that was is debated.</p>
      <p>Often the problem is not the waking; it is the alarm about being awake. If you surface calmly and drift back, that may simply be sleep doing what it does. If you surface into a churning mind at the same hour every night, that is a pattern worth reading. See the first question.</p>
    </>),
  },
  {
    id: 'unrefreshed', q: 'Why do I wake exhausted even after a full night?', tiers: ['observation', 'classical'],
    a: (<>
      <p>Because time in bed is not the same as restoration. Chinese medicine treats sleep as work the body does: repair, consolidation, the night shift. It is possible to be present for the whole shift while little of the work gets done.</p>
      <p>Unrefreshing sleep is worth taking seriously. Sometimes the cause is timing and light, and this pack is enough. Sometimes it is mechanical: loud snoring or pauses in breathing need a proper sleep assessment, and I say that without hedging. And sometimes it is a deeper depletion, the person running on empty long before bedtime. The night can only give back what the day has left in the account.</p>
    </>),
  },
  {
    id: 'bedtime', q: 'Does the time I go to bed matter, or only how long I sleep?', tiers: ['established', 'classical'],
    a: (<>
      <p>Both, but regularity matters more than most people think. A steady wake time, weekends included, is the strongest anchor you can give the body clock, and bedtime tends to settle around it. Irregular sleep times are linked with poorer sleep and poorer daytime function, even when the total hours look fine.</p>
      <p>The classical view agrees from its own direction. <L href="/pack/organ-clock">The organ clock</L> gives 11pm to 3am to the Gallbladder and the Liver, and the traditional advice is to be asleep before that window opens.</p>
    </>),
  },
  {
    id: 'help', q: 'When is bad sleep something to get help with?', tiers: ['observation'],
    a: (<>
      <p>When it stops being about the nights. Weeks, not days; mood and concentration fraying; the day organised around dreading the night. Loud snoring, gasping, or pauses in breathing that someone has noticed: raise it with your doctor promptly, as a sleep study may be needed. Low mood with early waking deserves attention in its own right.</p>
      <p>And the quieter threshold: when the light is right, the habits are sound, and the pattern persists anyway. That persistence is information. <L href="/pack/getting-help">When to get help, and where</L> has the detail.</p>
    </>),
  },
];

// Four more, drafted from public Australian sources for Steven to review and
// put into his own words. Each is plain general guidance, nothing individual.
export const MORE_ANSWERS: QA[] = [
  {
    id: 'shift-work', q: 'I work shifts. Does any of this apply to me?', tiers: ['established'], draft: true,
    a: (<>
      <p>The principles apply; the clock times do not. Your body still reads light as &ldquo;day&rdquo; and dark as &ldquo;night&rdquo;, so the work is to move those signals to suit the shift: bright light while you need to be alert, and as little as you can manage on the way home and before your main sleep.</p>
      <p>Protect the sleep you get as if it were a night. A dark, cool, quiet room, the phone silenced, and a household that knows not to knock. Keep your sleep and wake times as steady as the roster allows, and be careful with caffeine in the second half of a shift.</p>
      <p>Shift work is hard on sleep however well it is managed, and sleepiness on the drive home is a safety matter in its own right. If you are nodding at the wheel, that is the thing to raise with your doctor first.</p>
    </>),
  },
  {
    id: 'snoring-partner', q: 'My partner snores. What can either of us do?', tiers: ['established'], draft: true,
    a: (<>
      <p>Two different questions hide in this one. The first is your sleep: earplugs, steady background sound, going to bed first, or a second bed on the bad nights are all reasonable, and none of them is a comment on the relationship.</p>
      <p>The second is their health. Loud, regular snoring, particularly with pauses, gasping or choking, or with heavy daytime sleepiness, is worth a conversation with a doctor, because it can be a sign of obstructive sleep apnoea. You are the one who can hear it, so you may be the one who has to say so.</p>
      <p>Ordinary snoring is often worse lying on the back and after alcohol. <L href="/pack/getting-help">When to get help, and where</L> explains what a sleep study involves.</p>
    </>),
  },
  {
    id: 'perimenopause', q: 'My sleep changed in my forties. Is it the perimenopause?', tiers: ['established', 'observation'], draft: true,
    a: (<>
      <p>It may well be part of it. Broken sleep is one of the most common experiences of the years around menopause, and hot flushes and night sweats are a frequent cause of waking. For many women a hot flush and a 3am wake are the same event.</p>
      <p>The practical layer is mostly temperature: a cool room, bedding in layers you can shed without getting up, water and a cool flannel within reach, and less alcohol in the evening. Light and a steady wake time matter as much as they ever did.</p>
      <p>It is also the stage of life when other causes of poor sleep become more common, snoring and sleep apnoea among them, so it is worth not assuming. If your nights have changed and stayed changed, bring this up with your primary care provider. There is more that can be done than most women are told.</p>
    </>),
  },
  {
    id: 'children', q: 'What about my children and their screens?', tiers: ['established'], draft: true,
    a: (<>
      <p>The same light reaches the same clock, in a body that needs more sleep than yours. Australian guidelines for children and young people recommend 9 to 11 hours of sleep a night from 5 to 13 years and 8 to 10 hours from 14 to 17, with consistent bed and wake times.</p>
      <p>The same guidelines suggest no more than two hours a day of recreational screen time, no screens in the hour before sleep, and keeping screens out of the bedroom. Those three are the whole of the wind-down, written for a household.</p>
      <p>Children copy evenings more readily than they obey rules about them. A house where the lights go warm and low and the adults put their phones down is doing most of the teaching.</p>
    </>),
  },
];
