// The five days, in order. Every page's back/next navigation reads from here.
export type Day = { n: number; label: string; title: string; short: string; href: string; teaser: string; image: string };

export const DAYS: Day[] = [
  { n: 0, label: 'Day 0', short: 'turning the phone red', title: 'Turn the phone red tonight', href: '/day-0', teaser: 'About a minute to set up, once. Then it runs itself every evening.', image: 'red-phone' },
  { n: 1, label: 'Day 1', short: 'two maps of one night', title: 'Two maps of one night', href: '/day-1', teaser: 'Modern physiology and the older Chinese map, side by side, with a live organ clock.', image: 'moon-hills' },
  { n: 2, label: 'Day 2', short: 'the evening wind-down', title: 'The evening wind-down', href: '/wind-down', teaser: 'The ninety minutes before bed, timed from your bedtime, and what to do if you wake.', image: 'lamp-bedroom' },
  { n: 3, label: 'Day 3', short: 'morning light', title: 'Morning light', href: '/morning-light', teaser: 'How long outside, by the kind of sky, and a short practice to greet the sun.', image: 'veranda-sunrise' },
  { n: 4, label: 'Day 4', short: 'supplements, honestly', title: 'Is there something I can take?', href: '/day-4', teaser: 'The honest answer to the question Steven is asked most.', image: 'teapot' },
  { n: 5, label: 'Day 5', short: 'keeping the dark', title: 'Keeping the dark', href: '/day-5', teaser: 'The two habits to keep, the whole reset on one screen, and what to do with your log.', image: 'night-window' },
];

export const dayByN = (n: number) => DAYS.find((d) => d.n === n)!;

// Where each email anchor (RYS 04) lands now that each day has its own page.
export const ANCHOR_TARGETS: Record<string, string> = {
  'day-0': '/day-0',
  'day-0-ipad': '/day-0#day-0-ipad',
  'day-0-android': '/day-0#day-0-android',
  'day-0-guide': '/day-0',
  'day-1': '/day-1',
  'day-1-guide': '/day-1',
  'day-2': '/wind-down',
  'day-2-audio': '/wind-down#day-2-extras',
  'day-2-log': '/log',
  'day-3': '/morning-light',
  'day-3-reel': '/morning-light#day-3-reel',
  'day-4': '/day-4',
  'day-5': '/day-5',
};
