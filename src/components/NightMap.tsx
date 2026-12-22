/**
 * The map of the four 3am patterns. A sketch of one night: sleep runs deep
 * in the first half and shallow in the second, so the same four nudges that
 * pass unnoticed at midnight reach the surface at three. A drawing of the
 * idea, not a measurement.
 */
const NUDGES = [
  { x: 372, label: '1', name: 'A disturbance' },
  { x: 432, label: '2', name: 'A stress hormone' },
  { x: 492, label: '3', name: 'Blood sugar' },
  { x: 552, label: '4', name: 'A habit' },
];

// Depth of sleep across the night: four cycles, each shallower than the last.
const CURVE =
  'M40 62 C70 62 78 210 120 214 C160 218 168 96 196 92 C224 88 236 196 272 198 C306 200 314 104 340 100 C366 96 376 150 404 152 C430 154 438 92 462 90 C486 88 494 128 520 130 C544 132 552 84 578 80 C596 78 610 70 640 64';

export function NightMap() {
  const ink = 'rgb(var(--rys-ink))';
  const muted = 'rgb(var(--rys-muted))';
  const orn = 'rgb(var(--rys-ornament))';
  return (
    <figure>
      <svg viewBox="0 0 680 330" role="img" aria-labelledby="nm-t nm-d" className="h-auto w-full">
        <title id="nm-t">One night of sleep, and the four nudges</title>
        <desc id="nm-d">
          Sleep is deep in the first half of the night and shallow in the second. The same four nudges, a disturbance,
          a stress hormone, a dip in blood sugar and a habit, do not reach the surface before midnight but do between
          two and four in the morning.
        </desc>
        {/* the waking surface */}
        <line x1="40" y1="62" x2="640" y2="62" stroke={muted} strokeWidth="1" strokeDasharray="3 4" />
        <text x="40" y="50" fontSize="13" fill={muted} fontFamily="var(--rys-font-sans)">awake</text>
        <text x="40" y="236" fontSize="13" fill={muted} fontFamily="var(--rys-font-sans)">deep sleep</text>
        {/* the small hours */}
        <rect x="350" y="62" width="226" height="176" fill="rgb(var(--rys-ornament) / 0.14)" />
        <text x="463" y="258" textAnchor="middle" fontSize="13" fill={ink} fontFamily="var(--rys-font-sans)">the small hours: lighter sleep</text>
        <path d={CURVE} fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
        {/* the same nudge early in the night: it does not reach the surface */}
        <g>
          <line x1="120" y1="206" x2="120" y2="170" stroke={orn} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M115 176 L120 168 L125 176" fill="none" stroke={orn} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="132" y="182" fontSize="13" fill={muted} fontFamily="var(--rys-font-sans)">the same nudge,</text>
          <text x="132" y="198" fontSize="13" fill={muted} fontFamily="var(--rys-font-sans)">slept through</text>
        </g>
        {/* the four nudges in the small hours */}
        {NUDGES.map((n) => (
          <g key={n.label}>
            <line x1={n.x} y1="150" x2={n.x} y2="70" stroke={orn} strokeWidth="1.6" strokeLinecap="round" />
            <path d={`M${n.x - 5} 78 L${n.x} 68 L${n.x + 5} 78`} fill="none" stroke={orn} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={n.x} cy="166" r="11" fill="rgb(var(--rys-canvas))" stroke={ink} strokeWidth="1" />
            <text x={n.x} y="171" textAnchor="middle" fontSize="13" fill={ink} fontFamily="var(--rys-font-sans)">{n.label}</text>
          </g>
        ))}
        {/* hours */}
        {[['10pm', 40], ['midnight', 190], ['2am', 340], ['4am', 490], ['6am', 640]].map(([t, x]) => (
          <text key={t} x={x} y="292" textAnchor={x === 40 ? 'start' : x === 640 ? 'end' : 'middle'} fontSize="13" fill={muted} fontFamily="var(--rys-font-sans)">{t}</text>
        ))}
        <line x1="40" y1="272" x2="640" y2="272" stroke="rgb(var(--rys-line))" strokeWidth="1" />
      </svg>
      <figcaption className="mt-3 text-[0.9rem] text-muted">
        <span className="flex flex-wrap gap-x-5 gap-y-1">
          {NUDGES.map((n) => (
            <span key={n.label}><span className="text-ink">{n.label}</span> {n.name}</span>
          ))}
        </span>
        <span className="mt-2 block">A sketch of the idea, not a recording of anyone&rsquo;s night.</span>
      </figcaption>
    </figure>
  );
}
