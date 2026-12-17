'use client';

import { useEffect, useState } from 'react';

/** In for four, out for eight. A slow circle to follow with the eyes half closed. */
export function BreathGuide() {
  const [on, setOn] = useState(false);
  const [phase, setPhase] = useState<'in' | 'out'>('in');
  const [count, setCount] = useState(1);

  useEffect(() => {
    if (!on) return;
    let p: 'in' | 'out' = 'in';
    let c = 1;
    setPhase('in'); setCount(1);
    const t = setInterval(() => {
      c += 1;
      if (p === 'in' && c > 4) { p = 'out'; c = 1; }
      else if (p === 'out' && c > 8) { p = 'in'; c = 1; }
      setPhase(p); setCount(c);
    }, 1000);
    return () => clearInterval(t);
  }, [on]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-56 w-56 items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute rounded-full border border-[rgb(var(--rys-ornament))] bg-[rgb(var(--rys-ornament)/0.18)] motion-reduce:!transition-none"
          style={{
            width: on && phase === 'in' ? '100%' : '45%',
            height: on && phase === 'in' ? '100%' : '45%',
            transition: `width ${phase === 'in' ? 4 : 8}s ease-in-out, height ${phase === 'in' ? 4 : 8}s ease-in-out`,
          }}
        />
        <p className="relative font-serif text-[1.8rem] text-ink" aria-live="off">
          {on ? (phase === 'in' ? `In, ${count}` : `Out, ${count}`) : 'Ready'}
        </p>
      </div>
      <button type="button" onClick={() => setOn(!on)} className="mt-4 min-h-[3rem] rounded-full border border-ink px-7 text-ink">
        {on ? 'Stop' : 'Breathe with this'}
      </button>
      <p className="mt-3 text-center text-[0.9rem] text-muted">In for four, out for eight. A few minutes, then let the counting go.</p>
    </div>
  );
}
