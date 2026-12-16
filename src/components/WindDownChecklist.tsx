'use client';

import { useEffect, useState } from 'react';
import { Tier, type TierKind } from './Tier';

export type WindDownStep = {
  id: string;
  minutesBefore: number | null; // null = all night
  whenLabel: string;
  action: React.ReactNode;
  why: React.ReactNode;
  tier: TierKind;
};

const BEDTIME_KEY = 'rys:bedtime';

// A night runs noon to noon, so ticks made after midnight still count for
// the evening they belong to, and the list is fresh again by the next dusk.
function nightKey(now = new Date()) {
  const d = new Date(now.getTime() - 12 * 3600_000);
  const p = (n: number) => String(n).padStart(2, '0');
  return `rys:winddown:${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function clockAt(bedtime: string, minutesBefore: number) {
  const [h, m] = bedtime.split(':').map(Number);
  const total = (((h * 60 + m - minutesBefore) % 1440) + 1440) % 1440;
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'am' : 'pm'}`;
}

export function WindDownChecklist({ steps }: { steps: WindDownStep[] }) {
  const [bedtime, setBedtime] = useState('22:30');
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const b = localStorage.getItem(BEDTIME_KEY);
      if (b && /^\d{2}:\d{2}$/.test(b)) setBedtime(b);
      setDone(JSON.parse(localStorage.getItem(nightKey()) || '{}'));
      // Tidy away earlier nights so nothing piles up on the device.
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        if (k && k.startsWith('rys:winddown:') && k !== nightKey()) localStorage.removeItem(k);
      }
    } catch { /* storage unavailable: the list still works for this visit */ }
  }, []);

  function changeBedtime(v: string) {
    if (!/^\d{2}:\d{2}$/.test(v)) return;
    setBedtime(v);
    try { localStorage.setItem(BEDTIME_KEY, v); } catch {}
    window.dispatchEvent(new Event('rys:bedtime'));
  }

  function toggle(id: string) {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try { localStorage.setItem(nightKey(), JSON.stringify(next)); } catch {}
      return next;
    });
  }

  const first = steps.find((s) => s.minutesBefore !== null);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 rounded-2xl border border-line bg-surface px-5 py-5">
        <div>
          <p className="text-[0.95rem] text-muted">First step</p>
          <p className="mt-1 font-serif text-[1.75rem] leading-tight">
            {first ? <>Lights low at {clockAt(bedtime, first.minutesBefore ?? 90)}</> : null}
          </p>
        </div>
        <label className="flex items-center gap-3 text-[0.95rem] text-muted">
          I go to bed at
          <input
            type="time"
            value={bedtime}
            step={900}
            onChange={(e) => changeBedtime(e.target.value)}
            className="min-h-[var(--rys-touch)] rounded-lg border border-line bg-canvas px-3 text-base text-ink"
          />
        </label>
      </div>

      <ol className="mt-6 overflow-hidden rounded-2xl border border-line" aria-label="Tonight's wind-down">
        {steps.map((s, i) => {
          const checked = !!done[s.id];
          // Each row sits a shade further into the dark than the one before.
          const shade = (i / (steps.length - 1)) * 0.14;
          const time = s.minutesBefore === null ? s.whenLabel : clockAt(bedtime, s.minutesBefore);
          return (
            <li
              key={s.id}
              className="border-t border-line first:border-t-0"
              style={{ backgroundColor: `rgb(var(--rys-deep) / ${shade})` }}
            >
              <label className="flex cursor-pointer items-start gap-4 px-4 py-4 sm:px-5">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(s.id)}
                  className="rys-check mt-1 shrink-0"
                  aria-describedby={`${s.id}-body`}
                />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span className={`font-serif text-[1.25rem] ${checked ? 'text-muted' : 'text-ink'}`}>{time}</span>
                    <span className="text-[0.85rem] text-muted">
                      {checked ? 'Done' : s.minutesBefore === null ? '' : s.whenLabel}
                    </span>
                  </span>
                  {/* Ticking folds the step away, so the evening visibly closes behind you. */}
                  <span
                    id={`${s.id}-body`}
                    className="grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none"
                    style={{ gridTemplateRows: checked ? '0fr' : '1fr', opacity: checked ? 0 : 1 }}
                    aria-hidden={checked}
                  >
                    <span className="min-h-0 overflow-hidden">
                      <span className="mt-1 block">{s.action}</span>
                      <span className="mt-1.5 block text-[0.9rem] leading-snug text-muted">{s.why}</span>
                      <span className="mt-2 block"><Tier kind={s.tier} /></span>
                    </span>
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ol>

      <p className="mt-4 text-[0.9rem] text-muted">
        Your ticks and bedtime stay on this device. Nothing is sent anywhere, and the list clears itself by tomorrow afternoon.
      </p>
    </div>
  );
}
