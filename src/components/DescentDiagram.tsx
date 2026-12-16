/**
 * The ninety-minute wind-down as a staircase going down into the dark.
 * Each step is a little lower, and holds a little less light, than the last. Drawn in
 * the current mode's colours, so it reads in day, night and red alike.
 */
const STEPS = [
  { when: '90 min', what: 'Lights low and warm. Work stops.' },
  { when: '60 min', what: 'Screens red. Room cool.' },
  { when: '30 min', what: 'Something dull, on paper.' },
  { when: 'In bed', what: 'A long, slow out-breath.' },
];

export function DescentDiagram() {
  const w = 640;
  const h = 200;
  const stepW = w / STEPS.length;
  return (
    <figure className="mt-10" aria-labelledby="descent-caption">
      <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full" role="img" aria-hidden="true">
        {/* The horizon the evening starts from. */}
        <line x1="0" y1="24" x2={w} y2="24" stroke="rgb(var(--rys-ornament))" strokeWidth="1" strokeDasharray="2 5" />
        {STEPS.map((s, i) => {
          const top = 24 + (i + 1) * 34;
          return (
            <g key={s.when}>
              <rect
                x={i * stepW}
                y={top}
                width={stepW}
                height={h - top}
                fill="rgb(var(--rys-ornament))"
                opacity={0.5 - i * 0.12}
              />
              <line x1={i * stepW} y1={top} x2={(i + 1) * stepW} y2={top} stroke="rgb(var(--rys-ornament))" strokeWidth="2" />
            </g>
          );
        })}
        {/* A small moon where the descent ends. */}
        <path d={`M${w - 46} 150 a14 14 0 1 0 12 22 a11 11 0 0 1 -12 -22z`} fill="rgb(var(--rys-ornament))" />
      </svg>
      <ol className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
        {STEPS.map((s) => (
          <li key={s.when}>
            <span className="block font-serif text-[1.3rem] leading-tight text-ink">{s.when}</span>
            <span className="block text-[0.9rem] leading-snug text-muted">{s.what}</span>
          </li>
        ))}
      </ol>
      <figcaption id="descent-caption" className="sr-only">
        The last ninety minutes before bed, drawn as steps going down into the dark: lights low at
        ninety minutes, screens red at sixty, something dull at thirty, a long out-breath in bed.
      </figcaption>
    </figure>
  );
}
