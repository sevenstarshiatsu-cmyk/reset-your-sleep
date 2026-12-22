'use client';

import { useEffect, useState } from 'react';

type Shown = 'day' | 'dusk' | 'night' | 'red';
type Settings = { mode?: 'auto' | 'day' | 'night'; city?: string };

type RysEngine = {
  zoneCoords: () => { zone: string; lat: number; lng: number; rough?: boolean };
  read: () => Settings;
  apply: (s?: Settings) => Shown;
};

declare global {
  interface Window { __rys?: RysEngine }
}

/**
 * One switch. By default the page follows the evening on its own: it dims at
 * dusk and turns red late at night, timed from sunset where the device is.
 * The switch flips between light and dark by hand; once flipped, a small
 * "follow the evening" link hands control back.
 */
export function LightControl() {
  const [settings, setSettings] = useState<Settings>({});
  const [shown, setShown] = useState<Shown | null>(null);

  useEffect(() => {
    const rys = window.__rys;
    if (!rys) return;
    const s = rys.read();
    // Settings saved by the earlier five-option picker collapse to the switch.
    const legacy = s.mode as string | undefined;
    if (legacy === 'dusk') s.mode = 'day';
    if (legacy === 'red') s.mode = 'night';
    if (legacy !== s.mode) {
      try { localStorage.setItem('rys:light', JSON.stringify(s)); } catch { /* private mode */ }
    }
    setSettings(s);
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
    // The menu offers "follow the evening" on phones, where the header is short.
    const follow = () => {
      const next: Settings = { mode: 'auto' };
      setSettings(next);
      try { localStorage.setItem('rys:light', JSON.stringify(next)); } catch { /* private mode */ }
      setShown(rys.apply(next));
    };
    window.addEventListener('rys:follow-evening', follow);
    return () => { window.clearInterval(t); window.removeEventListener('rys:follow-evening', follow); };
  }, []);

  function save(next: Settings) {
    setSettings(next);
    try { localStorage.setItem('rys:light', JSON.stringify(next)); } catch { /* private mode */ }
    if (window.__rys) setShown(window.__rys.apply(next));
  }

  const dark = shown === 'night' || shown === 'red';
  const manual = settings.mode === 'day' || settings.mode === 'night';

  return (
    <div className="no-print flex items-center gap-3">
      {manual && (
        <button
          type="button"
          onClick={() => save({ mode: 'auto' })}
          className="hidden min-h-[var(--rys-touch)] whitespace-nowrap text-[0.85rem] text-gold underline decoration-1 underline-offset-4 lg:inline"
        >
          Follow the evening
        </button>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={dark}
        aria-label={`Night light${manual ? ', set by hand' : ', following the evening'}`}
        onClick={() => save({ mode: dark ? 'day' : 'night' })}
        className="relative flex h-[var(--rys-touch)] w-[5.25rem] shrink-0 items-center rounded-full border border-line bg-surface px-1.5"
      >
        <span className="flex w-full justify-between px-1.5 text-muted" aria-hidden="true">
          <SunGlyph />
          <MoonGlyph />
        </span>
        <span
          aria-hidden="true"
          className="absolute top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-[rgb(var(--rys-ornament))] transition-[left] duration-300 motion-reduce:transition-none"
          style={{ left: dark ? 'calc(100% - 2.35rem)' : '0.35rem' }}
        />
      </button>
    </div>
  );
}

function SunGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20">
      <circle cx="10" cy="10" r="3.6" fill="currentColor" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1="10" y1="2" x2="10" y2="4.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" transform={`rotate(${a} 10 10)`} />
      ))}
    </svg>
  );
}

function MoonGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20">
      <path d="M12 3.5a6.5 6.5 0 1 0 4.6 11.1A5.2 5.2 0 0 1 12 3.5z" fill="currentColor" />
    </svg>
  );
}
