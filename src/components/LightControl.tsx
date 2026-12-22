'use client';

import type React from 'react';
import { useEffect, useState } from 'react';

type Shown = 'day' | 'dusk' | 'night' | 'red';
type Choice = 'day' | 'dusk' | 'night';

type RysEngine = {
  zoneCoords: () => { zone: string; lat: number; lng: number; rough?: boolean };
  choose: (mode: Choice) => Shown;
  apply: () => Shown;
};

declare global {
  interface Window { __rys?: RysEngine }
}

const OPTIONS: { value: Choice; label: string; Glyph: () => React.ReactElement }[] = [
  { value: 'day', label: 'Day', Glyph: SunGlyph },
  { value: 'dusk', label: 'Dusk', Glyph: DuskGlyph },
  { value: 'night', label: 'Night', Glyph: MoonGlyph },
];

/**
 * Day, dusk or night. Each visit starts where the device's clock says it
 * should; a choice made here lasts for the visit (see lightScript).
 */
export function LightControl() {
  const [shown, setShown] = useState<Shown | null>(null);

  useEffect(() => {
    const rys = window.__rys;
    if (!rys) return;
    setShown(rys.apply());
    // First visit from a time zone without a named city: look up rough
    // coordinates for the zone (a static file, nothing sent), keep them, re-apply.
    const g = rys.zoneCoords();
    if (g.rough && g.zone) {
      fetch('/zones.json')
        .then((r) => (r.ok ? r.json() : null))
        .then((all: Record<string, [number, number]> | null) => {
          const c = all?.[g.zone];
          if (!c) return;
          try { localStorage.setItem('rys:geo', JSON.stringify({ zone: g.zone, lat: c[0], lng: c[1] })); } catch {}
          setShown(rys.apply());
        })
        .catch(() => {});
    }
    document.documentElement.setAttribute('data-mode-ready', '');
    const t = window.setInterval(() => setShown(rys.apply()), 60_000);
    return () => window.clearInterval(t);
  }, []);

  const current = shown === 'red' ? 'night' : shown;

  return (
    <fieldset className="no-print flex h-[var(--rys-touch)] shrink-0 items-center rounded-full border border-line bg-surface p-1">
      <legend className="sr-only">Light</legend>
      {OPTIONS.map(({ value, label, Glyph }) => (
        <label
          key={value}
          title={label}
          className="rys-light flex h-full w-9 cursor-pointer items-center justify-center rounded-full text-muted transition-colors duration-200 motion-reduce:transition-none"
        >
          <input
            type="radio"
            name="rys-light"
            value={value}
            checked={current === value}
            onChange={() => { if (window.__rys) setShown(window.__rys.choose(value)); }}
            className="sr-only"
          />
          <span className="sr-only">{label}</span>
          <Glyph />
        </label>
      ))}
    </fieldset>
  );
}

function SunGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="3.6" fill="currentColor" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1="10" y1="2" x2="10" y2="4.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" transform={`rotate(${a} 10 10)`} />
      ))}
    </svg>
  );
}

function DuskGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5.5 13.5a4.5 4.5 0 0 1 9 0z" fill="currentColor" />
      <path d="M2 13.5h16M5 16.5h10M10 4v2.4M4.2 7.2l1.6 1.6M15.8 7.2l-1.6 1.6" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function MoonGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M12 3.5a6.5 6.5 0 1 0 4.6 11.1A5.2 5.2 0 0 1 12 3.5z" fill="currentColor" />
    </svg>
  );
}
