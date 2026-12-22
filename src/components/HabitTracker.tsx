'use client';

import { useEffect, useState } from 'react';
import { addDays, dayNumber, iso, pretty } from '@/lib/fortnight';

const KEY = 'rys:pack:tracker';
const LENGTH = 30;
const HABITS = [
  { id: 'm', short: 'Morning', text: 'Outside in natural light within an hour of waking' },
  { id: 'e', short: 'Evening', text: 'The last hour before bed warm, dim and screen-free' },
] as const;
type Id = (typeof HABITS)[number]['id'];
type State = { start: string; days: Record<string, Partial<Record<Id, boolean>>> };

/**
 * Thirty days, two habits. Others track thirty things; this tracks the two
 * that carry the weight. No streak, no score, no reminder. Kept on the device.
 */
export function HabitTracker() {
  const [state, setState] = useState<State | null>(null);
  const [ready, setReady] = useState(false);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    try { const v = localStorage.getItem(KEY); if (v) setState(JSON.parse(v)); } catch {}
    setReady(true);
  }, []);
  if (!ready) return null;

  const today = iso(new Date());
  const save = (s: State | null) => {
    setState(s);
    try { s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY); } catch {}
  };
  const s = state ?? { start: today, days: {} };
  const days = Array.from({ length: LENGTH }, (_, i) => addDays(s.start, i));
  const toggle = (d: string, h: Id) => save({ ...s, days: { ...s.days, [d]: { ...s.days[d], [h]: !s.days[d]?.[h] } } });
  const n = Math.min(LENGTH, Math.max(1, dayNumber(s.start, today)));

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {HABITS.map((h) => (
          <label key={h.id} className="grid min-h-[4rem] cursor-pointer grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-3 rounded-2xl border border-gold/60 bg-surface px-5 py-4">
            <input type="checkbox" className="rys-check" checked={!!s.days[today]?.[h.id]} onChange={() => toggle(today, h.id)} disabled={today > days[LENGTH - 1]} />
            <span><span className="block text-[0.85rem] text-muted">{h.short}, today</span><span className="font-serif text-[1.25rem] leading-snug text-ink">{h.text}</span></span>
          </label>
        ))}
      </div>

      <h3 className="mt-10 text-[1.5rem]">{state ? `Day ${n} of ${LENGTH}` : 'Your thirty days start with the first tick'}</h3>
      <p className="mt-1 text-[0.9rem] text-muted">Top mark is the morning, bottom mark the evening. Tap either on any day so far to change it.</p>
      <ol className="mt-4 grid grid-cols-6 gap-1.5 sm:grid-cols-10 sm:gap-2" aria-label="Thirty days">
        {days.map((d, i) => {
          const future = d > today;
          return (
            <li key={d} className={`rounded-xl border bg-canvas px-1 py-1.5 text-center ${d === today ? 'border-ink' : 'border-line'} ${future ? 'opacity-40' : ''}`}>
              <span className="block text-[0.72rem] text-muted">{i + 1}</span>
              <span className="mt-1 flex flex-col items-center gap-1">
                {HABITS.map((h) => (
                  <button key={h.id} type="button" disabled={future} onClick={() => toggle(d, h.id)} aria-pressed={!!s.days[d]?.[h.id]}
                    aria-label={`Day ${i + 1}, ${pretty(d)}, ${h.short.toLowerCase()}`}
                    className="flex h-7 w-full items-center justify-center">
                    <span className={`block h-3 w-3 rounded-full border border-[rgb(var(--rys-muted))] ${s.days[d]?.[h.id] ? 'bg-[rgb(var(--rys-gold))]' : ''}`} />
                  </button>
                ))}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 max-w-prose text-muted">
        A blank mark is information, not a failure. On a bad week, hold only these two and let everything else go.
      </p>

      <div className="mt-6 border-t border-line pt-4">
        <p className="text-[0.9rem] text-muted">Kept in this browser on this device. Nothing is sent anywhere.</p>
        {confirm ? (
          <p className="mt-2 flex flex-wrap items-center gap-3">
            <span>Clear these thirty days and start again?</span>
            <button type="button" onClick={() => { save(null); setConfirm(false); }} className="min-h-[var(--rys-touch)] rounded-full border border-ink px-4 text-ink">Yes, clear them</button>
            <button type="button" onClick={() => setConfirm(false)} className="min-h-[var(--rys-touch)] px-3 text-muted">Keep them</button>
          </p>
        ) : state ? (
          <button type="button" onClick={() => setConfirm(true)} className="min-h-[var(--rys-touch)] text-muted">Start a fresh thirty days</button>
        ) : null}
      </div>
    </div>
  );
}
