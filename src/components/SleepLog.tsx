'use client';

import type React from 'react';
import { useEffect, useMemo, useState } from 'react';

type How = '' | 'W' | 'H' | 'C' | 'D' | '0';
type Entry = {
  lightsOut: string;
  lastScreen: string;
  morningLight: string;
  lastFood: string;
  wokeAt: string;
  how: How;
  backToSleep: string;
  notes: string;
};
type Log = { start: string; nights: Record<string, Entry> };

const KEY = 'rys:log';
const EMPTY: Entry = { lightsOut: '', lastScreen: '', morningLight: '', lastFood: '', wokeAt: '', how: '', backToSleep: '', notes: '' };

export const HOW: { k: Exclude<How, ''>; label: string }[] = [
  { k: 'W', label: 'Sudden and wired, heart going' },
  { k: 'H', label: 'Hungry, shaky or sweaty' },
  { k: 'C', label: 'Calm, simply awake' },
  { k: 'D', label: 'Disturbed by something: heat, noise, bladder, partner, pet' },
  { k: '0', label: 'Slept through' },
];
const BACK = ['', 'Under 15 minutes', '15 to 30 minutes', '30 to 60 minutes', 'Over an hour', 'Did not get back to sleep'];

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (s: string, n: number) => { const d = new Date(`${s}T12:00:00`); d.setDate(d.getDate() + n); return iso(d); };
const pretty = (s: string) => new Date(`${s}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
/** The night being logged: before 6 pm it is last night, after 6 pm tonight. */
const currentNight = () => { const d = new Date(); if (d.getHours() < 18) d.setDate(d.getDate() - 1); return iso(d); };

function read(): Log | null {
  try { const v = localStorage.getItem(KEY); return v ? (JSON.parse(v) as Log) : null; } catch { return null; }
}

export function SleepLog() {
  const [log, setLog] = useState<Log | null>(null);
  const [night, setNight] = useState<string>('');
  const [draft, setDraft] = useState<Entry>(EMPTY);
  const [saved, setSaved] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const l = read();
    setLog(l);
    const n = currentNight();
    setNight(n);
    setDraft(l?.nights[n] ?? EMPTY);
  }, []);

  const start = log?.start ?? night;
  const days = useMemo(() => (start ? Array.from({ length: 14 }, (_, i) => addDays(start, i)) : []), [start]);

  function pick(n: string) {
    setNight(n);
    setDraft(log?.nights[n] ?? EMPTY);
    setSaved(false);
    document.getElementById('log-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    const next: Log = { start: log?.start ?? night, nights: { ...(log?.nights ?? {}), [night]: draft } };
    if (night < next.start) next.start = night;
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    setLog(next);
    setSaved(true);
  }

  function clearAll() {
    try { localStorage.removeItem(KEY); } catch {}
    setLog(null);
    setDraft(EMPTY);
    setConfirmClear(false);
    setNight(currentNight());
  }

  const rows = days.map((d, i) => ({ n: i + 1, date: d, e: log?.nights[d] }));

  function asText() {
    const lines = rows.filter((r) => r.e).map((r) => {
      const e = r.e!;
      return [
        `Night ${r.n}, ${pretty(r.date)}`,
        `  Lights out ${e.lightsOut || '-'}, last screen ${e.lastScreen || '-'}, morning light outside ${e.morningLight || '-'} min`,
        `  Last food and drink: ${e.lastFood || '-'}`,
        `  Woke ${e.wokeAt || '-'}, how: ${HOW.find((h) => h.k === e.how)?.label ?? '-'}, back to sleep: ${e.backToSleep || '-'}`,
        e.notes ? `  Notes: ${e.notes}` : '',
      ].filter(Boolean).join('\n');
    });
    return `My two-week sleep log\n\n${lines.join('\n\n')}`;
  }

  function csv() {
    const head = ['Night', 'Date', 'Lights out', 'Last screen', 'Morning light (min)', 'Last food and drink', 'Woke at', 'How', 'Back to sleep', 'Notes'];
    const q = (s: string) => `"${s.replace(/"/g, '""')}"`;
    const body = rows.filter((r) => r.e).map((r) => {
      const e = r.e!;
      return [String(r.n), r.date, e.lightsOut, e.lastScreen, e.morningLight, e.lastFood, e.wokeAt, e.how, e.backToSleep, e.notes].map(q).join(',');
    });
    const blob = new Blob([[head.map(q).join(','), ...body].join('\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sleep-log.csv';
    a.click();
  }

  async function copy() {
    try { await navigator.clipboard.writeText(asText()); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch {}
  }

  const filled = rows.filter((r) => r.e).length;
  const set = (k: keyof Entry) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setDraft({ ...draft, [k]: e.target.value }); setSaved(false); };
  const field = 'mt-1 block min-h-[var(--rys-touch)] w-full rounded-xl border border-line bg-canvas px-3 text-ink';

  if (!night) return null;

  return (
    <div>
      <h3 className="sr-only">Your fortnight</h3>
      <ol className="grid grid-cols-7 gap-1.5 sm:gap-2" aria-label="Your fortnight. Choose a night to fill in or change it.">
        {rows.map((r) => {
          const on = r.date === night;
          const future = r.date > currentNight();
          return (
            <li key={r.date}>
              <button
                type="button"
                disabled={future}
                onClick={() => pick(r.date)}
                aria-pressed={on}
                aria-label={`Night ${r.n}, ${pretty(r.date)}${r.e ? ', filled in' : ''}`}
                className={`flex min-h-[4.25rem] w-full flex-col items-center justify-center rounded-xl border text-center disabled:opacity-40 ${on ? 'border-ink' : 'border-line'} ${r.e ? 'bg-[rgb(var(--rys-ornament)/0.22)]' : 'bg-canvas'}`}
              >
                <span className="text-[0.75rem] text-muted">{r.n}</span>
                <span className="font-serif text-[1.35rem] leading-none text-ink">{r.e?.how || (r.e ? '·' : '')}</span>
                {r.e?.morningLight ? <span className="text-[0.7rem] text-muted">{r.e.morningLight}m</span> : null}
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-[0.9rem] text-muted">
        {filled === 0 ? 'Nothing logged yet. Night 1 is the first one you fill in.' : `${filled} of 14 nights logged. The letter is how you woke; the small number is minutes of morning light.`}
      </p>

      <form id="log-form" onSubmit={save} className="mt-10 scroll-mt-6 rounded-2xl border border-line bg-surface px-5 py-6 sm:px-7">
        <h3 className="text-[1.6rem]">{pretty(night)}, and the morning after</h3>
        <p className="mt-1 text-[0.95rem] text-muted">Fill it in over breakfast, not at 3am. Guessed times are fine.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <label className="block">Lights out<input type="time" value={draft.lightsOut} onChange={set('lightsOut')} className={field} /></label>
          <label className="block">Last screen<input type="time" value={draft.lastScreen} onChange={set('lastScreen')} className={field} /></label>
          <label className="block">Morning light outside, in minutes<input type="number" inputMode="numeric" min={0} max={240} value={draft.morningLight} onChange={set('morningLight')} className={field} /></label>
          <label className="block">Last food and drink, and what<input type="text" value={draft.lastFood} onChange={set('lastFood')} placeholder="e.g. 7pm dinner, chamomile at 9" className={field} /></label>
          <label className="block">Woke in the night at<input type="time" value={draft.wokeAt} onChange={set('wokeAt')} className={field} /></label>
          <label className="block">Back to sleep in
            <select value={draft.backToSleep} onChange={set('backToSleep')} className={field}>
              {BACK.map((b) => <option key={b} value={b}>{b || 'Choose'}</option>)}
            </select>
          </label>
        </div>
        <fieldset className="mt-6">
          <legend>How you woke <span className="text-muted">(the one that matters most)</span></legend>
          <div className="mt-2 grid gap-2">
            {HOW.map((h) => (
              <label key={h.k} className={`flex min-h-[var(--rys-touch)] cursor-pointer items-center gap-3 rounded-xl border px-3 ${draft.how === h.k ? 'border-ink' : 'border-line'}`}>
                <input type="radio" name="how" value={h.k} checked={draft.how === h.k} onChange={() => { setDraft({ ...draft, how: h.k }); setSaved(false); }} className="accent-[rgb(var(--rys-gold))]" />
                <span className="w-5 font-serif text-[1.2rem] text-ink">{h.k}</span>
                <span>{h.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="mt-6 block">Notes <span className="text-muted">(alcohol, a late dinner, a hard session, an argument, a hot night, travel, a change in medication)</span>
          <textarea value={draft.notes} onChange={set('notes')} rows={3} className="mt-1 block w-full rounded-xl border border-line bg-canvas px-3 py-2 text-ink" />
        </label>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button type="submit" className="rys-primary inline-flex min-h-[3rem] items-center rounded-full bg-ink px-7 text-canvas">Save this night</button>
          <span role="status" className="text-muted">{saved ? 'Saved on this device.' : ''}</span>
        </div>
      </form>

      <div className="mt-10 rounded-2xl border border-line px-5 py-5 sm:px-7">
        <h3 className="text-[1.4rem]">Keep it, print it or send it</h3>
        <p className="mt-1 text-[0.95rem] text-muted">
          The log lives only in this browser. Nothing is sent anywhere unless you choose to send it.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={csv} disabled={!filled} className="min-h-[var(--rys-touch)] rounded-full border border-ink px-5 text-ink disabled:opacity-40">Download a spreadsheet</button>
          <button type="button" onClick={copy} disabled={!filled} className="min-h-[var(--rys-touch)] rounded-full border border-ink px-5 text-ink disabled:opacity-40">{copied ? 'Copied' : 'Copy as text'}</button>
          <button type="button" onClick={() => window.print()} className="min-h-[var(--rys-touch)] rounded-full border border-ink px-5 text-ink">Print</button>
          <a
            href={filled ? `mailto:sleep@stevenboothacupuncture.com.au?subject=${encodeURIComponent('My sleep log')}&body=${encodeURIComponent(asText())}` : undefined}
            aria-disabled={!filled}
            className={`inline-flex min-h-[var(--rys-touch)] items-center rounded-full border border-ink px-5 text-ink no-underline ${filled ? '' : 'pointer-events-none opacity-40'}`}
          >
            Email it to Steven
          </a>
        </div>
        <div className="mt-6 border-t border-line pt-4">
          {confirmClear ? (
            <p className="flex flex-wrap items-center gap-3">
              <span>Clear every night from this device? This cannot be undone.</span>
              <button type="button" onClick={clearAll} className="min-h-[var(--rys-touch)] rounded-full border border-ink px-4 text-ink">Yes, clear it</button>
              <button type="button" onClick={() => setConfirmClear(false)} className="min-h-[var(--rys-touch)] px-3 text-muted">Keep it</button>
            </p>
          ) : (
            <button type="button" onClick={() => setConfirmClear(true)} className="min-h-[var(--rys-touch)] text-muted">Start a fresh log</button>
          )}
        </div>
      </div>
    </div>
  );
}
