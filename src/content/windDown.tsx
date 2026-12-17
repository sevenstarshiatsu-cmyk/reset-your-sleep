import type React from 'react';
import type { TierKind } from '@/components/Tier';

export type Item = { action: string; after?: React.ReactNode; why: string; tier: TierKind };
export type Moment = { id: string; minutesBefore: number; when: string; name: string; items: Item[] };

/** The evening in four moments, the same four the staircase shows. */
export const MOMENTS: Moment[] = [
  {
    id: 'm90',
    minutesBefore: 90,
    when: '90 minutes before',
    name: 'Lights low, work closed',
    items: [
      {
        action: 'Overhead lights off. Low, warm lamps only, or switch to a gentle red light or beeswax candlelight.',
        why: 'The cells in your eye that set the body clock appear to be concentrated in the lower part of the retina, the part that looks up. Ceiling light may have the most direct line to your clock.',
        tier: 'established',
      },
      {
        action: 'Stop work and email, if you haven’t already. Close the day’s open loops.',
        why: 'Late problem-solving loads the queue that runs at 3am.',
        tier: 'observation',
      },
    ],
  },
  {
    id: 'm60',
    minutesBefore: 60,
    when: '60 minutes before',
    name: 'Screens, routine, a cool room',
    items: [
      {
        action: 'Screens down, or red. If the sunset automation is set, the phone is already red.',
        after: <> Not set yet? <a href="/#day-0" className="text-gold">Day 0 shows how</a>.</>,
        why: 'The eye’s chronoreceptors are most sensitive to blue light around 480 nanometres, so a bright screen reads as noon. And the scroll keeps the mind switched on.',
        tier: 'established',
      },
      {
        action: 'Your evening supplements, if you take any, and your self-care routine.',
        why: 'The same small routine at the same time each night becomes a cue in itself. The body learns the sequence that ends in sleep.',
        tier: 'observation',
      },
      {
        action: 'Cool the bedroom: cool, dark, quiet.',
        why: 'Core temperature is meant to fall around now, and sleep comes most easily as it does. A warm room works against it.',
        tier: 'established',
      },
    ],
  },
  {
    id: 'm30',
    minutesBefore: 30,
    when: '30 minutes before',
    name: 'Something dull',
    items: [
      {
        action: 'Something dull and analogue: a paper book, a gratitude journal and a few reflections to pack up the day, a warm shower or hot foot soak, slow stretching.',
        why: 'Boredom is the on-ramp to sleep. Stimulation is the off-ramp.',
        tier: 'observation',
      },
    ],
  },
  {
    id: 'm0',
    minutesBefore: 0,
    when: 'In bed',
    name: 'A long out-breath',
    items: [
      {
        action: 'Lengthen the exhale and turn the senses inwards: in for four, out for six to eight, for a few minutes.',
        why: 'A long out-breath seems to shift the nervous system off watch. It is also something to do with a busy mind that is not thinking.',
        tier: 'synthesis',
      },
    ],
  },
];

/** Set up once, true all night. */
export const ALL_NIGHT: Item = {
  action: 'Windows completely blacked out, standby lights covered, phone on flight mode and far from reach.',
  why: 'Darkness is the signal the clock has counted on for the whole of human history. It cannot read a dark that is only mostly dark.',
  tier: 'established',
};
