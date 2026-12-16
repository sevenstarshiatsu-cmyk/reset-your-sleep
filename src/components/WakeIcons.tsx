/** Line drawings for "If you wake in the night", one per point. Decorative. */
const common = {
  width: 44, height: 44, viewBox: '0 0 48 48', fill: 'none',
  stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export function IconGetUp() {
  // A door left ajar, with a step out of it.
  return (
    <svg {...common}>
      <path d="M12 42V7h20v35" />
      <path d="M12 7l14 4v34l-14-3" />
      <circle cx="22" cy="26" r="1" fill="currentColor" />
      <path d="M36 30h7m-3-3 3 3-3 3" />
    </svg>
  );
}

export function IconLowLight() {
  // A candle, its flame low.
  return (
    <svg {...common}>
      <path d="M18 42V24h12v18" />
      <path d="M14 42h20" />
      <path d="M24 24v-3" />
      <path d="M24 9c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8z" />
    </svg>
  );
}

export function IconClockAway() {
  // A clock face turned to the wall: you see its back and feet, not the time.
  return (
    <svg {...common}>
      <ellipse cx="24" cy="22" rx="13" ry="14" />
      <path d="M17 34l-3 6m17-6 3 6" />
      <circle cx="24" cy="22" r="3" />
      <path d="M14 6l-4 4m24-4 4 4" />
    </svg>
  );
}

export function IconCalm() {
  // Water settling: three easing lines.
  return (
    <svg {...common}>
      <path d="M6 18c4-4 8-4 12 0s8 4 12 0 8-4 12 0" />
      <path d="M8 27c3.5-2.5 7.5-2.5 11 0s7.5 2.5 11 0 7.5-2.5 10 0" />
      <path d="M12 36c3-1 6-1 9 0s6 1 9 0 5-1 7 0" />
    </svg>
  );
}

export function IconDecline() {
  // An invitation left sealed.
  return (
    <svg {...common}>
      <rect x="7" y="13" width="34" height="23" rx="2" />
      <path d="M7 15l17 12 17-12" />
      <path d="M32 6l9 9m0-9-9 9" />
    </svg>
  );
}
