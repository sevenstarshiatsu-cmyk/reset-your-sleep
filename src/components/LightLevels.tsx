/**
 * How bright the world is, on a log scale, so the gap between indoors and a
 * dull morning outside is visible. Rough typical figures (lux), from the
 * standard illuminance tables.
 */
const ROWS = [
  { label: 'A lamp-lit living room', lux: 50, show: 'about 50' },
  { label: 'A bright office', lux: 400, show: '300 to 500' },
  { label: 'A dull, overcast morning outside', lux: 1000, show: 'about 1,000' },
  { label: 'Ordinary daylight, out of direct sun', lux: 15000, show: '10,000 to 25,000' },
  { label: 'Direct sun', lux: 100000, show: 'up to 100,000' },
];

export function LightLevels() {
  const max = Math.log10(100000);
  return (
    <figure>
      <ul className="space-y-4">
        {ROWS.map((r, i) => {
          const pct = (Math.log10(r.lux) / max) * 100;
          const outdoors = i >= 2;
          return (
            <li key={r.label}>
              <p className="flex flex-wrap justify-between gap-x-4 text-[0.95rem]">
                <span>{r.label}</span>
                <span className="text-muted">{r.show} lux</span>
              </p>
              <div className="mt-1 h-3 w-full rounded-full bg-[rgb(var(--rys-line)/0.6)]">
                <div className="h-3 rounded-full" style={{ width: `${pct}%`, background: outdoors ? 'rgb(var(--rys-ornament))' : 'rgb(var(--rys-muted) / 0.55)' }} />
              </div>
            </li>
          );
        })}
      </ul>
      <figcaption className="mt-4 text-[0.9rem] text-muted">
        Each step along the bar is ten times brighter than the last. Even a dull morning outside is many times brighter
        than a well-lit room. Rough typical figures.
      </figcaption>
    </figure>
  );
}
