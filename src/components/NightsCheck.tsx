'use client';

import { useEffect, useState } from 'react';

/**
 * Six plain questions, asked before the reset and again after two weeks.
 * The answers are shown side by side. No score and no label: the reader
 * draws their own conclusion.
 */
const QUESTIONS: { id: string; q: string; a: string[] }[] = [
  { id: 'fall', q: 'How long does it usually take you to fall asleep?', a: ['Under 15 minutes', '15 to 30 minutes', '30 to 60 minutes', 'Over an hour'] },
  { id: 'wake', q: 'How often do you wake in the night and stay awake?', a: ['Rarely', 'Once or twice a week', 'Most nights', 'Every night'] },
  { id: 'hour', q: 'If you wake, when is it usually?', a: ['I don’t', 'Before 1am', '1 to 3am', '3 to 5am', 'No pattern'] },
  { id: 'morning', q: 'How do you usually feel when you get up?', a: ['Rested', 'Okay', 'Groggy', 'Exhausted'] },
  { id: 'screens', q: 'Screens in the last hour before bed?', a: ['Never', 'Some nights', 'Most nights', 'Every night'] },
  { id: 'light', q: 'Outside in daylight within an hour of waking?', a: ['Most days', 'Some days', 'Rarely', 'Never'] },
];

type Answers = Record<string, string> & { date?: string };
const KEYS = { before: 'rys:check:before', after: 'rys:check:after' } as const;

const load = (k: string): Answers | null => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } };

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-12-25" (the device's own date when saved) shown as "25 Dec". */
function shortDate(iso: string) {
  const [, m, d] = iso.split('-').map(Number);
  return m && d ? `${d} ${MONTHS[m - 1]}` : iso;
}

export function NightsCheck({ which }: { which: 'before' | 'after' }) {
  const [mine, setMine] = useState<Answers>({});
  const [other, setOther] = useState<Answers | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const m = load(KEYS[which]);
    if (m) { setMine(m); setDone(true); }
    setOther(load(KEYS[which === 'before' ? 'after' : 'before']));
  }, [which]);

  function save() {
    const now = new Date();
    const v = { ...mine, date: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}` };
    try { localStorage.setItem(KEYS[which], JSON.stringify(v)); } catch {}
    setMine(v);
    setDone(true);
  }

  const before = which === 'before' ? mine : other;
  const after = which === 'after' ? mine : other;
  const complete = QUESTIONS.every((q) => mine[q.id]);

  if (done && before && after && Object.keys(before).length && Object.keys(after).length) {
    return (
      <div>
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Your answers before the reset and after two weeks</caption>
          <thead>
            <tr className="border-b border-line text-[0.9rem] text-muted">
              <th className="py-2 pr-4 font-normal">Question</th>
              <th className="py-2 pr-4 font-normal">Before{before.date ? `, ${shortDate(before.date)}` : ''}</th>
              <th className="py-2 font-normal">Now{after.date ? `, ${shortDate(after.date)}` : ''}</th>
            </tr>
          </thead>
          <tbody>
            {QUESTIONS.map((q) => (
              <tr key={q.id} className="border-b border-line align-top">
                <th scope="row" className="py-3 pr-4 font-normal text-muted">{q.q}</th>
                <td className="py-3 pr-4">{before[q.id] ?? '-'}</td>
                <td className={`py-3 ${before[q.id] !== after[q.id] ? 'font-semibold text-ink' : ''}`}>{after[q.id] ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-[0.9rem] text-muted">Answers that changed are in bold. What they mean is yours to judge.</p>
        <button type="button" onClick={() => setDone(false)} className="mt-2 min-h-[var(--rys-touch)] text-gold">Change my answers</button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-line bg-surface px-5 py-5">
        <p>Saved on this device{mine.date ? ` on ${shortDate(mine.date)}` : ''}.{' '}
          {which === 'before' ? <>After two weeks, answer the same six again on <a href="/day-5#your-log" className="text-gold">the Day 5 page</a> and see them side by side.</> : <>Answer the first six on <a href="/log#before" className="text-gold">the log page</a> to see a before and after.</>}
        </p>
        <button type="button" onClick={() => setDone(false)} className="mt-2 min-h-[var(--rys-touch)] text-gold">Change my answers</button>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (complete) save(); }} className="space-y-6">
      {QUESTIONS.map((q) => (
        <fieldset key={q.id}>
          <legend className="font-serif text-[1.3rem] leading-snug text-ink">{q.q}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {q.a.map((a) => (
              <label key={a} className={`inline-flex min-h-[var(--rys-touch)] cursor-pointer items-center rounded-full border px-4 ${mine[q.id] === a ? 'border-ink bg-[rgb(var(--rys-ornament)/0.22)] text-ink' : 'border-line text-muted'}`}>
                <input type="radio" name={`${which}-${q.id}`} value={a} checked={mine[q.id] === a} onChange={() => setMine({ ...mine, [q.id]: a })} className="sr-only" />
                {a}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <button type="submit" disabled={!complete} className="rys-primary inline-flex min-h-[3rem] items-center rounded-full bg-ink px-7 text-canvas disabled:opacity-40">
        Save my answers
      </button>
    </form>
  );
}
