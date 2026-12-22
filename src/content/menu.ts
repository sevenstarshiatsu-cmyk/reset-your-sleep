// The sixteen things on page one of Sleep Hygiene and Behavioural Strategies.
// The menu the reader picks two from, and what the planner offers.
export type MenuItem = { id: string; text: string; when: string; note?: string };

export const MENU: { group: string; items: MenuItem[] }[] = [
  {
    group: 'Tonight',
    items: [
      { id: 'overhead', text: 'Overhead lights off, lamps only', when: 'From dusk' },
      { id: 'warm-dim', text: 'Warm, dim light for the last two hours', when: 'Evening' },
      { id: 'screens', text: 'Screens away, or filtered and dimmed', when: 'Last hour' },
      { id: 'cool', text: 'Bedroom cool, around 18 to 20 °C', when: 'Before bed' },
      { id: 'notebook', text: 'Notebook and pen by the bed, not the phone', when: 'Before bed' },
      { id: 'supper', text: 'A small protein-and-fat supper if dinner was light', when: '1 to 2 hours before bed', note: 'Read section 2 first if you take diabetes medication.' },
      { id: 'dark', text: 'Room dark: no standby lights, phone out', when: 'Lights out' },
    ],
  },
  {
    group: 'Tomorrow morning',
    items: [
      { id: 'outside', text: 'Outside into daylight, actually outdoors', when: 'First hour awake' },
      { id: 'minutes', text: 'A few minutes under clear sky; 10 to 20 under cloud', when: 'First hour awake' },
      { id: 'wake-time', text: 'Same wake time as yesterday, weekends too', when: 'Every day' },
    ],
  },
  {
    group: 'This week',
    items: [
      { id: 'caffeine', text: 'Last caffeine of the day', when: 'By about 2 pm' },
      { id: 'sunset', text: 'Ten minutes outside near sunset', when: 'Most evenings' },
      { id: 'alcohol', text: 'Two clear weeks without evening alcohol', when: 'As a trial', note: 'Read the caution in section 2 first.' },
      { id: 'move', text: 'Move your body, earlier in the day', when: 'Most days' },
      { id: 'worry', text: 'Ten minutes of planned worry, on paper', when: 'Early evening' },
    ],
  },
];

export const MENU_ITEMS: MenuItem[] = MENU.flatMap((g) => g.items);
export const menuText = (id: string) => MENU_ITEMS.find((m) => m.id === id)?.text ?? id;
