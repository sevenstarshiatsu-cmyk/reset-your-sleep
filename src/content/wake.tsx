import type React from 'react';
import { IconGetUp, IconLowLight, IconClockAway, IconCalm, IconDecline } from '@/components/WakeIcons';

// If you wake in the night. Shared by the wind-down page and the night screen.
export const WAKE: { icon: React.ReactNode; title: string; text: React.ReactNode; extra?: React.ReactNode; nightExtra?: React.ReactNode; tier?: 'established' | 'observation' }[] = [
  {
    icon: <IconGetUp />,
    title: 'Don’t fight it lying there',
    text: 'Awake and not drifting off after twenty minutes or so? Get up. Lying awake rehearses the habit that bed is for thinking. Back to bed when you feel sleepy.',
    tier: 'established',
  },
  {
    icon: <IconLowLight />,
    title: 'Keep the light warm and low',
    text: 'A dull book in another room, no overhead lights, no bathroom floodlight.',
  },
  {
    icon: <IconClockAway />,
    title: 'Stop checking the clock',
    text: 'Turn it away. Knowing the time only adds arithmetic and dread.',
    extra: <>Do <strong className="font-semibold">not</strong> give in to the temptation to touch your phone!</>,
    // The night screen is read on the phone itself, so it gets a gentler line. The wind-down page keeps Steven's.
    nightExtra: <>Then put the phone down, and leave it there.</>,
  },
  {
    icon: <IconCalm />,
    title: 'Take the drama out',
    text: '“I’m awake, my sleep is lighter now, I’ll be sleepy again shortly” is true, and it keeps the wake small.',
  },
  {
    icon: <IconDecline />,
    title: 'Decline the invitation to think',
    text: 'The brain has learned that 3am is productive. Declining the meeting, night after night, is how the booking eventually lapses.',
    tier: 'observation',
  },
];
