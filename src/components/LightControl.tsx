'use client';

import { useEffect, useId, useRef, useState } from 'react';

type Mode = 'auto' | 'day' | 'dusk' | 'night' | 'red';
type Settings = { mode?: Mode; city?: string };

type RysEngine = {
  CITIES: Record<string, { name: string }>;
  read: () => Settings;
  apply: (s?: Settings) => Exclude<Mode, 'auto'>;
};

declare global {
  interface Window { __rys?: RysEngine }
}

const MODES: { value: Mode; label: string; note: string }[] = [
  { value: 'auto', label: 'Follow the evening', note: 'Dims at dusk and turns red late at night' },
  { value: 'day', label: 'Day', note: 'Cream and ink' },
  { value: 'dusk', label: 'Dusk', note: 'Dimmer and warmer' },
  { value: 'night', label: 'Night', note: 'Amber on dark' },
  { value: 'red', label: 'Red', note: 'For the middle of the night' },
];

const NAMES: Record<Exclude<Mode, 'auto'>, string> = { day: 'Day', dusk: 'Dusk', night: 'Night', red: 'Red' };

export function LightControl() {
  const [settings, setSettings] = useState<Settings>({});
  const [current, setCurrent] = useState<Exclude<Mode, 'auto'> | null>(null);
  const [cities, setCities] = useState<[string, string][]>([]);
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rys = window.__rys;
    if (!rys) return;
    const s = rys.read();
    setSettings(s);
    setCurrent(rys.apply());
    setCities(Object.entries(rys.CITIES).map(([k, v]) => [k, v.name]));
    document.documentElement.setAttribute('data-mode-ready', '');
    // Follow the evening as it happens, without a reload.
    const t = window.setInterval(() => setCurrent(rys.apply()), 60_000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [open]);

  function update(next: Settings) {
    const merged = { ...settings, ...next };
    setSettings(merged);
    try { localStorage.setItem('rys:light', JSON.stringify(merged)); } catch { /* private mode */ }
    if (window.__rys) setCurrent(window.__rys.apply(merged));
  }

  const auto = !settings.mode || settings.mode === 'auto';

  return (
    <div ref={wrapRef} className="no-print relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-[var(--rys-touch)] items-center gap-2 rounded-full border border-line px-4 text-[0.95rem] text-ink"
      >
        <ModeGlyph mode={current ?? 'day'} />
        <span>
          {current ? NAMES[current] : 'Light'}
          <span className="sr-only">{auto ? ', following the evening' : ', set by hand'}. Change light.</span>
        </span>
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute right-0 z-20 mt-2 w-[min(20rem,calc(100vw-2.5rem))] rounded-2xl border border-line bg-surface p-4 shadow-[0_12px_40px_rgb(var(--rys-deep)/0.25)]"
        >
          <fieldset>
            <legend className="mb-2 font-serif text-xl">Light</legend>
            <div className="space-y-1">
              {MODES.map((m) => (
                <label key={m.value} className="flex min-h-[var(--rys-touch)] cursor-pointer items-start gap-3 rounded-lg px-2 py-2">
                  <input
                    type="radio"
                    name="rys-mode"
                    className="mt-1.5 accent-[rgb(var(--rys-gold))]"
                    checked={(settings.mode ?? 'auto') === m.value}
                    onChange={() => update({ mode: m.value })}
                  />
                  <span>
                    <span className="block leading-snug">{m.label}</span>
                    <span className="block text-[0.85rem] leading-snug text-muted">{m.note}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          {auto && (
            <label className="mt-3 block text-[0.9rem] text-muted">
              Evenings where you are
              <select
                className="mt-1 block min-h-[var(--rys-touch)] w-full rounded-lg border border-line bg-canvas px-3 text-base text-ink"
                value={settings.city ?? 'byron'}
                onChange={(e) => update({ city: e.target.value })}
              >
                {cities.map(([k, name]) => (
                  <option key={k} value={k}>{name}</option>
                ))}
                <option value="clock">Use this device&rsquo;s clock only</option>
              </select>
              <span className="mt-2 block text-[0.8rem] leading-snug">
                Sunset is worked out on this device from the city you pick. Your location is never asked for.
              </span>
            </label>
          )}
        </div>
      )}
    </div>
  );
}

function ModeGlyph({ mode }: { mode: Exclude<Mode, 'auto'> }) {
  // A horizon line with the sun (or moon) at a height that matches the mode.
  const y = { day: 6, dusk: 11, night: 9, red: 9 }[mode];
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="shrink-0">
      <line x1="2" y1="14" x2="18" y2="14" stroke="currentColor" strokeWidth="1.2" />
      {mode === 'night' || mode === 'red' ? (
        <path d={`M11.5 ${y - 4} a4 4 0 1 0 2.5 6.6 a3.2 3.2 0 0 1 -2.5 -6.6z`} fill="currentColor" />
      ) : (
        <circle cx="10" cy={y} r="3.4" fill={mode === 'dusk' ? 'none' : 'currentColor'} stroke="currentColor" strokeWidth="1.2" />
      )}
    </svg>
  );
}
