// The Full Pack, in the order the four buyer emails take it.
export type Piece = { slug: string; href: string; title: string; when: string; teaser: string; image: string };

export const PIECES: Piece[] = [
  { slug: 'listen', href: '/pack/listen', title: 'The recordings', when: 'Tonight', teaser: 'The full Sleep Induction Meditation, the six-minute re-settle and Settling the Body for Sleep.', image: 'headphones-pillow' },
  { slug: 'why-3am', href: '/pack/why-3am', title: 'Why 3am?', when: 'This week', teaser: 'Why the small hours are when people wake, the four usual causes, and how to tell which is yours.', image: 'clock-3am' },
  { slug: 'strategies', href: '/pack/strategies', title: 'Sleep Hygiene and Behavioural Strategies', when: 'Next week', teaser: 'The practical layer: light, food, temperature and a place for racing thoughts. Pick two.', image: 'linen-window' },
  { slug: 'organ-clock', href: '/pack/organ-clock', title: 'The organ clock', when: 'Week three', teaser: 'The classical clock, live, with a poster to download and a wallpaper for your phone.', image: 'moon-bowl' },
  { slug: 'answered', href: '/pack/answered', title: 'Sleep, Answered', when: 'Whenever you like', teaser: 'Straight answers to the questions Steven is asked most, each marked for how firm it is.', image: 'armchair-book' },
];

export const MORE: Piece[] = [
  { slug: 'supplements', href: '/pack/supplements', title: 'Supplements, one by one', when: 'When you are curious', teaser: 'A calm, plain guide to what you will see discussed everywhere, and how strong the evidence really is.', image: 'herb-jars' },
  { slug: 'getting-help', href: '/pack/getting-help', title: 'When to get help, and where', when: 'If the nights stay hard', teaser: 'The signs worth a proper assessment, what a sleep study is, and the free Australian programs.', image: 'ocean-sunrise' },
];

export const TOOLS = [
  { href: '/pack/planner', title: 'The fortnight planner', teaser: 'One or two changes, held for two weeks, so you can read what they did.' },
  { href: '/pack/tracker', title: 'Thirty days, two habits', teaser: 'Morning light and a dark last hour. Nothing else is counted.' },
  { href: '/log', title: 'The two-week sleep log', teaser: 'The same log as the free reset, with the column that matters most: how you woke.' },
  { href: '/pack/3am', title: 'The 3am card', teaser: 'One red screen that starts from how you woke, and what to do about it. The free night screen is the simpler one.' },
];

/** The piece that follows this one in the suggested order. */
export function nextPiece(slug: string): { href: string; label: string } | undefined {
  const i = PIECES.findIndex((p) => p.slug === slug);
  const n = i >= 0 ? PIECES[i + 1] : undefined;
  return n ? { href: n.href, label: `Next: ${n.title}` } : undefined;
}
