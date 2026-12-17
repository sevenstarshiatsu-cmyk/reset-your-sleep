import type React from 'react';

/**
 * A drawn phone screen for one step of a set-up. It stands in until Steven's
 * own screen recordings exist, and it stays legible in every light mode
 * because it is drawn in the page's own colours.
 */
export function DrawnScreen({ title, rows, active, toggle, tint }: { title: string; rows: string[]; active: number; toggle?: boolean; tint?: boolean }) {
  const top = 46;
  const rowH = 30;
  return (
    <svg viewBox="0 0 150 230" role="img" aria-label={`${title} screen, with ${rows[active]} picked out`} className="h-auto w-full max-w-[9.5rem]">
      <rect x="3" y="3" width="144" height="224" rx="20" fill="rgb(var(--rys-surface))" stroke="rgb(var(--rys-ornament))" strokeWidth="1.5" />
      {tint ? <rect x="9" y="9" width="132" height="212" rx="15" fill="rgb(150 20 10 / 0.18)" /> : null}
      <rect x="60" y="11" width="30" height="5" rx="2.5" fill="rgb(var(--rys-line))" />
      <text x="16" y="36" fontSize="11" fill="rgb(var(--rys-ink))" fontFamily="var(--rys-font-sans)" fontWeight="600">{title}</text>
      {rows.map((r, i) => {
        const y = top + i * rowH;
        const on = i === active;
        return (
          <g key={i}>
            <rect x="12" y={y} width="126" height={rowH - 5} rx="7" fill={on ? 'rgb(var(--rys-ornament) / 0.28)' : 'rgb(var(--rys-canvas))'} stroke={on ? 'rgb(var(--rys-ornament))' : 'none'} strokeWidth="1.2" />
            <text x="20" y={y + 16} fontSize="9" fill="rgb(var(--rys-ink))" fontFamily="var(--rys-font-sans)">{r}</text>
            {on && toggle ? (
              <g>
                <rect x="108" y={y + 6} width="22" height="13" rx="6.5" fill="rgb(var(--rys-ornament))" />
                <circle cx="123.5" cy={y + 12.5} r="5" fill="rgb(var(--rys-surface))" />
              </g>
            ) : on ? (
              <path d={`M124 ${y + 8} l5 4.5 l-5 4.5`} fill="none" stroke="rgb(var(--rys-ink))" strokeWidth="1.3" strokeLinecap="round" />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

/** A numbered set-up step: the drawing beside the words. */
export function Step({ n, children, screen }: { n: number; children: React.ReactNode; screen: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_7rem] items-start gap-5 border-t border-line py-6 sm:grid-cols-[minmax(0,1fr)_9.5rem] sm:gap-8">
      <div className="flex gap-4">
        <span className="font-serif text-[2rem] leading-none text-gold" aria-hidden="true">{n}</span>
        <div className="max-w-prose pt-1">{children}</div>
      </div>
      {screen}
    </li>
  );
}
