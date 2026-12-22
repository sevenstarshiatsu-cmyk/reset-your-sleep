'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MENU_ITEMS, menuText } from '@/content/menu';
import { MAX_CHANGES, EMPTY_PLANNER, addDays, dayNumber, iso, loadPlanner, pretty, savePlanner, type Fortnight, type PlannerState } from '@/lib/fortnight';

const LENGTH = 14;

/**
 * One change at a time (two at most), held for a fortnight. A tick a day for
 * each, a line of notes at the end, and then the next fortnight. No streaks,
 * no percentages. Everything is kept in this browser.
 */
export function Planner() {
  const [state, setState] = useState<PlannerState>(EMPTY_PLANNER);
  const [ready, setReady] = useState(false);
  const [day, setDay] = useState('');
  const [own, setOwn] = useState('');
  const [confirmEnd, setConfirmEnd] = useState(false);

  useEffect(() => { setState(loadPlanner()); setDay(iso(new Date())); setReady(true); }, []);

  const update = (s: PlannerState) => { setState(s); savePlanner(s); };
  if (!ready) return null;

  const today = iso(new Date());
  const cur = state.current;

  // Choosing: nothing under way yet.
  if (!cur) {
    const picks = state.picks;
    const togglePick = (id: string) => {
      const next = picks.includes(id) ? picks.filter((p) => p !== id) : picks.length < MAX_CHANGES ? [...picks, id] : picks;
      update({ ...state, picks: next });
    };
    const addOwn = () => {
      const t = own.trim();
      if (!t || picks.length >= MAX_CHANGES) return;
      update({ ...state, picks: [...picks, `own:${t.slice(0, 80)}`] });
      setOwn('');
    };
    const start = () => update({ ...state, picks: [], current: { start: today, changes: picks, days: {} } });
    return (
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <h3 className="text-[1.5rem]">Choose one or two</h3>
          <p className="mt-1 text-muted">From the menu in Sleep Hygiene and Behavioural Strategies, or one of your own.</p>
          <div className="mt-4 grid gap-1">
            {MENU_ITEMS.map((m) => {
              const on = picks.includes(m.id);
              const blocked = !on && picks.length >= MAX_CHANGES;
              return (
                <label key={m.id} className={`grid min-h-[var(--rys-touch)] grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-3 rounded-xl px-1 py-1.5 ${blocked ? 'opacity-50' : 'cursor-pointer'} ${on ? 'bg-[rgb(var(--rys-ornament)/0.16)]' : ''}`}>
                  <input type="checkbox" className="rys-check" checked={on} disabled={blocked} onChange={() => togglePick(m.id)} />
                  <span>{m.text}</span>
                </label>
              );
            })}
            {picks.filter((p) => p.startsWith('own:')).map((p) => (
              <label key={p} className="grid min-h-[var(--rys-touch)] cursor-pointer grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-3 rounded-xl bg-[rgb(var(--rys-ornament)/0.16)] px-1 py-1.5">
                <input type="checkbox" className="rys-check" checked onChange={() => togglePick(p)} />
                <span>{p.slice(4)}</span>
              </label>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-end gap-3">
            <label className="block min-w-0 flex-1">Or one of your own
              <input type="text" value={own} onChange={(e) => setOwn(e.target.value)} maxLength={80} placeholder="e.g. No email after dinner" className="mt-1 block min-h-[var(--rys-touch)] w-full rounded-xl border border-line bg-canvas px-3 text-ink" />
            </label>
            <button type="button" onClick={addOwn} disabled={!own.trim() || picks.length >= MAX_CHANGES} className="min-h-[var(--rys-touch)] rounded-full border border-ink px-5 text-ink disabled:opacity-40">Add</button>
          </div>
        </div>
        <div className="lg:sticky lg:top-8 lg:self-start">
          <div aria-live="polite" className="rounded-2xl border border-gold/60 bg-surface px-5 py-5 sm:px-6">
            <h3 className="text-[1.5rem]">This fortnight</h3>
            {picks.length ? (
              <ul className="mt-2 space-y-1">{picks.map((p) => <li key={p} className="font-serif text-[1.2rem] leading-snug text-ink">{p.startsWith('own:') ? p.slice(4) : menuText(p)}</li>)}</ul>
            ) : (
              <p className="mt-2 text-muted">Nothing chosen yet. Two is the limit, on purpose: stacked changes cannot be read.</p>
            )}
            <button type="button" onClick={start} disabled={!picks.length} className="rys-primary mt-4 inline-flex min-h-[3rem] items-center rounded-full bg-ink px-7 text-canvas disabled:opacity-40">Start today</button>
          </div>
          {state.past.length ? <Past past={state.past} /> : null}
        </div>
      </div>
    );
  }

  // Under way.
  const label = (c: string) => (c.startsWith('own:') ? c.slice(4) : menuText(c));
  const days = Array.from({ length: LENGTH }, (_, i) => addDays(cur.start, i));
  const sel = days.includes(day) ? day : days.includes(today) ? today : days[days.length - 1];
  const over = today > days[days.length - 1];
  const tick = (c: string) => {
    const d = { ...(cur.days[sel] ?? {}) };
    d[c] = !d[c];
    update({ ...state, current: { ...cur, days: { ...cur.days, [sel]: d } } });
  };
  const setNote = (note: string) => update({ ...state, current: { ...cur, note } });
  const finish = (keep: boolean) => {
    update({ picks: keep ? cur.changes.slice(0, MAX_CHANGES) : [], current: null, past: [cur, ...state.past].slice(0, 12) });
    setConfirmEnd(false);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12">
      <div>
        <p className="text-muted">Started {pretty(cur.start)}. {over ? 'The fortnight is complete.' : `Day ${dayNumber(cur.start, today)} of ${LENGTH}.`}</p>
        <ol className="mt-4 grid grid-cols-7 gap-1.5 sm:gap-2" aria-label="The fortnight. Choose a day to mark it.">
          {days.map((d, i) => {
            const done = cur.changes.filter((c) => cur.days[d]?.[c]).length;
            const future = d > today;
            return (
              <li key={d}>
                <button type="button" disabled={future} onClick={() => setDay(d)} aria-pressed={d === sel}
                  aria-label={`Day ${i + 1}, ${pretty(d)}, ${done} of ${cur.changes.length} marked`}
                  className={`flex min-h-[3.75rem] w-full flex-col items-center justify-center gap-1 rounded-xl border disabled:opacity-40 ${d === sel ? 'border-ink' : 'border-line'} bg-canvas`}>
                  <span className="text-[0.75rem] text-muted">{i + 1}</span>
                  <span className="flex gap-1" aria-hidden="true">
                    {cur.changes.map((c) => (
                      <span key={c} className={`h-2.5 w-2.5 rounded-full border border-[rgb(var(--rys-muted))] ${cur.days[d]?.[c] ? 'bg-[rgb(var(--rys-gold))]' : ''}`} />
                    ))}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 rounded-2xl border border-line bg-surface px-5 py-5 sm:px-7">
          <h3 className="text-[1.5rem]">{pretty(sel)}</h3>
          <div className="mt-3 grid gap-2">
            {cur.changes.map((c) => (
              <label key={c} className="grid min-h-[var(--rys-touch)] cursor-pointer grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-3">
                <input type="checkbox" className="rys-check" checked={!!cur.days[sel]?.[c]} onChange={() => tick(c)} />
                <span>{label(c)}</span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-[0.9rem] text-muted">A day left blank is information, not a failure. Saved on this device as you tick.</p>
        </div>
      </div>

      <div className="lg:sticky lg:top-8 lg:self-start">
        <div className="rounded-2xl border border-gold/60 bg-surface px-5 py-5 sm:px-6">
          <h3 className="text-[1.5rem]">{over ? 'What did you notice?' : 'Notes as you go'}</h3>
          <label className="mt-2 block text-muted">
            <span className="sr-only">Notes on this fortnight</span>
            <textarea value={cur.note ?? ''} onChange={(e) => setNote(e.target.value)} rows={4} placeholder="What changed in your nights, if anything" className="block w-full rounded-xl border border-line bg-canvas px-3 py-2 text-ink" />
          </label>
          <p className="mt-2 text-[0.9rem] text-muted">Read this beside <Link href="/log" className="text-gold">your sleep log</Link>. The log says what the nights did; this says what you changed.</p>
          {over ? (
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => finish(true)} className="rys-primary min-h-[3rem] rounded-full bg-ink px-6 text-canvas">Keep these and plan the next</button>
              <button type="button" onClick={() => finish(false)} className="min-h-[3rem] rounded-full border border-ink px-6 text-ink">Choose afresh</button>
            </div>
          ) : confirmEnd ? (
            <p className="mt-4 flex flex-wrap items-center gap-3">
              <span>End this fortnight early?</span>
              <button type="button" onClick={() => finish(false)} className="min-h-[var(--rys-touch)] rounded-full border border-ink px-4 text-ink">Yes, end it</button>
              <button type="button" onClick={() => setConfirmEnd(false)} className="min-h-[var(--rys-touch)] px-3 text-muted">Carry on</button>
            </p>
          ) : (
            <button type="button" onClick={() => setConfirmEnd(true)} className="mt-3 min-h-[var(--rys-touch)] text-muted">End this fortnight early</button>
          )}
        </div>
        {state.past.length ? <Past past={state.past} /> : null}
      </div>
    </div>
  );
}

function Past({ past }: { past: Fortnight[] }) {
  return (
    <details className="group mt-4 rounded-2xl border border-line px-5 py-3">
      <summary className="flex min-h-[var(--rys-touch)] cursor-pointer list-none items-center justify-between text-muted [&::-webkit-details-marker]:hidden">
        Earlier fortnights ({past.length})
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </summary>
      <ul className="space-y-4 pb-3 pt-1">
        {past.map((f) => (
          <li key={f.start}>
            <p className="text-[0.9rem] text-muted">From {pretty(f.start)}</p>
            <p className="text-ink">{f.changes.map((c) => (c.startsWith('own:') ? c.slice(4) : menuText(c))).join(' · ')}</p>
            {f.note ? <p className="mt-1 text-[0.95rem] text-muted">{f.note}</p> : null}
          </li>
        ))}
      </ul>
    </details>
  );
}
