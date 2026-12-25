'use client';

import { useEffect, useRef, useState } from 'react';

const SKIES = [
  { id: 'clear', label: 'Clear and sunny', minutes: 5, note: '5 to 10 minutes' },
  { id: 'overcast', label: 'Overcast', minutes: 15, note: '15 to 20 minutes' },
  { id: 'grey', label: 'Heavy grey or rain', minutes: 25, note: '20 to 30 minutes, my own rule of thumb' },
] as const;

const lastNight = () => { const d = new Date(); if (d.getHours() < 18) d.setDate(d.getDate() - 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

/** Counts down a morning's light by the kind of sky. Timed from the clock, so it keeps time with the screen off. */
export function LightTimer() {
  const [sky, setSky] = useState<(typeof SKIES)[number]>(SKIES[1]);
  const [endAt, setEndAt] = useState<number | null>(null);
  const [left, setLeft] = useState(sky.minutes * 60);
  const [finished, setFinished] = useState(false);
  const [logged, setLogged] = useState(false);
  const tick = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    if (endAt === null) return;
    const run = () => {
      const s = Math.max(0, Math.round((endAt - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) {
        setEndAt(null);
        setFinished(true);
        try { navigator.vibrate?.([200, 120, 200]); } catch {}
      }
    };
    run();
    tick.current = setInterval(run, 500);
    return () => clearInterval(tick.current);
  }, [endAt]);

  function choose(s: (typeof SKIES)[number]) {
    setSky(s); setEndAt(null); setLeft(s.minutes * 60); setFinished(false); setLogged(false);
  }
  function startPause() {
    if (endAt) { setEndAt(null); return; }
    setFinished(false);
    setEndAt(Date.now() + left * 1000);
  }
  function addToLog() {
    try {
      const raw = localStorage.getItem('rys:log');
      const log = raw ? JSON.parse(raw) : { start: lastNight(), nights: {} };
      const n = lastNight();
      const e = log.nights[n] ?? { lightsOut: '', lastScreen: '', morningLight: '', lastFood: '', wokeAt: '', how: '', backToSleep: '', notes: '' };
      e.morningLight = String(sky.minutes);
      log.nights[n] = e;
      if (n < log.start) log.start = n;
      localStorage.setItem('rys:log', JSON.stringify(log));
      setLogged(true);
    } catch {}
  }

  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, '0');
  const total = sky.minutes * 60;
  const frac = 1 - left / total;

  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <fieldset>
        <legend className="font-serif text-[1.3rem] text-ink">What is the sky doing?</legend>
        <div className="mt-3 grid gap-2">
          {SKIES.map((s) => (
            <label key={s.id} className={`flex min-h-[var(--rys-touch)] cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 ${sky.id === s.id ? 'border-ink bg-[rgb(var(--rys-ornament)/0.18)]' : 'border-line'}`}>
              <span className="flex items-center gap-3">
                <input type="radio" name="sky" checked={sky.id === s.id} onChange={() => choose(s)} className="accent-[rgb(var(--rys-gold))]" />
                {s.label}
              </span>
              <span className="text-[0.9rem] text-muted">{s.note}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-col items-center">
        <div className="relative h-44 w-44">
          <svg viewBox="0 0 120 120" className="h-44 w-44" aria-hidden="true">
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgb(var(--rys-line))" strokeWidth="6" />
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgb(var(--rys-ornament))" strokeWidth="6" strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 52}`} strokeDashoffset={`${2 * Math.PI * 52 * (1 - frac)}`} transform="rotate(-90 60 60)" />
          </svg>
          <p className="absolute inset-0 flex items-center justify-center font-serif text-[2.6rem] leading-none text-ink" role="timer" aria-live="off">{mm}:{ss}</p>
        </div>
        <div className="mt-4" />
        <div className="flex gap-2">
          <button type="button" onClick={startPause} className="rys-primary inline-flex min-h-[3rem] items-center rounded-full bg-ink px-7 text-canvas">
            {endAt ? 'Pause' : left < total && left > 0 ? 'Carry on' : 'Start'}
          </button>
          {left < total ? <button type="button" onClick={() => choose(sky)} className="min-h-[3rem] px-4 text-muted">Reset</button> : null}
        </div>
        <p role="status" className="mt-4 min-h-[3rem] text-center">
          {finished ? (
            <>
              That is your light for today.{' '}
              {logged ? <span className="text-muted">Added to your log.</span> : <button type="button" onClick={addToLog} className="min-h-[var(--rys-touch)] text-gold">Add it to my sleep log</button>}
            </>
          ) : (
            <span className="text-[0.9rem] text-muted">Outdoors, not through glass. No sunglasses; never look at the sun.</span>
          )}
        </p>
      </div>
    </div>
  );
}
