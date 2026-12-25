/**
 * The shape of a night: an illustrative hypnogram, 11 pm to 7 am. Deep sleep
 * crowds the first half, dreaming (REM) lengthens through the second, and the
 * Liver hour, 1 to 3 am, is shaded where both maps point. A shape, not a measurement.
 */
const LEVEL = { wake: 30, rem: 60, light: 96, deep: 140 } as const;
type L = keyof typeof LEVEL;

// [hour after 11 pm, level]
const PATH: [number, L][] = [
  [0, 'wake'], [0.2, 'light'], [0.5, 'deep'], [1.3, 'light'], [1.5, 'rem'], [1.65, 'light'],
  [1.9, 'deep'], [2.7, 'light'], [3.0, 'rem'], [3.3, 'light'], [3.35, 'wake'], [3.42, 'light'],
  [3.7, 'deep'], [4.0, 'light'], [4.4, 'rem'], [4.9, 'light'], [5.7, 'rem'], [6.4, 'light'],
  [6.45, 'wake'], [6.55, 'light'], [7.2, 'rem'], [7.8, 'light'], [8, 'wake'],
];

export function NightShape() {
  // Narrow viewBox and large type, so the labels stay about 11 px high on a phone.
  const w = 400;
  const h = 178;
  const x = (t: number) => 74 + (t / 8) * (w - 96);
  let d = '';
  PATH.forEach(([t, l], i) => {
    const y = LEVEL[l];
    if (i === 0) d += `M${x(t)} ${y}`;
    else d += ` H${x(t)} V${y}`;
  });
  const hours = ['11pm', '1am', '3am', '5am', '7am'];
  return (
    <figure className="mt-8" aria-labelledby="night-shape-cap">
      <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full" role="img" aria-hidden="true">
        <rect x={x(2)} y="20" width={x(4) - x(2)} height={h - 44} fill="rgb(var(--rys-ornament) / 0.18)" />
        <text x={(x(2) + x(4)) / 2} y="15" textAnchor="middle" fontSize="13" fill="rgb(var(--rys-muted))" fontFamily="var(--rys-font-sans)">the Liver hour</text>
        {(Object.keys(LEVEL) as L[]).map((k) => (
          <g key={k}>
            <line x1={x(0)} x2={x(8)} y1={LEVEL[k]} y2={LEVEL[k]} stroke="rgb(var(--rys-line))" strokeWidth="1" />
            <text x={x(0) - 8} y={LEVEL[k] + 4} textAnchor="end" fontSize="13" fill="rgb(var(--rys-muted))" fontFamily="var(--rys-font-sans)">
              {k === 'rem' ? 'Dreaming' : k === 'wake' ? 'Awake' : k === 'light' ? 'Light' : 'Deep'}
            </text>
          </g>
        ))}
        <path d={d} fill="none" stroke="rgb(var(--rys-ink))" strokeWidth="2" strokeLinejoin="round" />
        {hours.map((lab, i) => (
          <text key={lab} x={x(i * 2)} y={h - 6} textAnchor="middle" fontSize="13" fill="rgb(var(--rys-muted))" fontFamily="var(--rys-font-sans)">{lab}</text>
        ))}
      </svg>
      <figcaption id="night-shape-cap" className="mt-2 text-[0.9rem] text-muted">
        One night, drawn as a shape: deep sleep crowds the first half, dreaming lengthens through the second, and brief
        wakes are normal. An illustration, not a measurement.
      </figcaption>
    </figure>
  );
}
