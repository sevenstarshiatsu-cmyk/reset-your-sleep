// The four usual causes of small-hours waking, as Why 3am names them.
// Shared by the reading page, the noticing list and the 3am card.
export type PatternKey = 'disturbance' | 'stress' | 'sugar' | 'habit';

export const PATTERNS: { key: PatternKey; n: number; short: string; title: string; kicker: string; signs: string[]; doHref: string; doLabel: string }[] = [
  {
    key: 'disturbance', n: 1, short: 'An ordinary disturbance',
    title: 'Ordinary light sleep meeting an ordinary disturbance',
    kicker: 'The simplest explanation, and the most often overlooked',
    signs: [
      'I wake at different times, and there is usually an obvious reason.',
      'The room is warm, or I wake hot.',
      'I had caffeine in the afternoon, or alcohol in the evening.',
      'I wake needing the bathroom.',
      'A pet, a partner, a child, snoring, noise or a light wakes me.',
      'Once awake, I get back to sleep fairly easily.',
    ],
    doHref: '#do-first', doLabel: 'Fix the room, not the body',
  },
  {
    key: 'stress', n: 2, short: 'A stress hormone, too hard and too early',
    title: 'A stress hormone arriving too hard and too early',
    kicker: 'The right hormone at the wrong strength',
    signs: [
      'I wake suddenly and completely: switched on, not drifting up.',
      'I am alert, not groggy. Tired but wired.',
      'My heart is going, sometimes with a slight sweat or a sense of dread.',
      'My mind is already deep in a problem, often one that is not urgent.',
      'I am awake for an hour or more, and sleep returns just as the alarm does.',
    ],
    doHref: '#do-stress', doLabel: 'If the stress pattern fits',
  },
  {
    key: 'sugar', n: 3, short: 'A dip in overnight blood sugar',
    title: 'A dip in overnight blood sugar',
    kicker: 'A small low, treated by the body as an emergency',
    signs: [
      'I wake hungry, shaky, sweaty or with a headache.',
      'A little food settles me back to sleep.',
      'Dinner is early or light, with nothing after.',
      'I have recently changed how I eat, fast or train.',
      'It follows a large, sweet or refined dinner, or evening alcohol.',
      'I wake at a very consistent time each night.',
    ],
    doHref: '#do-sugar', doLabel: 'If the blood-sugar pattern fits',
  },
  {
    key: 'habit', n: 4, short: 'A habit that has outlived its cause',
    title: 'A habit that has outlived its cause',
    kicker: 'When the body has moved on but the pattern has not',
    signs: [
      'I wake at almost exactly the same time, night after night.',
      'The original stress has genuinely passed.',
      'I wake calmly. No pounding heart, simply and completely awake.',
      'I have started to expect it, and I check the clock when I surface.',
      'I am sleepy on the sofa and alert the moment I lie down.',
    ],
    doHref: '#do-habit', doLabel: 'If the habit pattern fits',
  },
];
