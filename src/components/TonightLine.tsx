'use client';

import { useEffect, useState } from 'react';

/** The one-glance answer: what to do first tonight, from the saved bedtime. */
export function TonightLine() {
  const [bed, setBed] = useState('22:30');
  useEffect(() => {
    const read = () => {
      try {
        const b = localStorage.getItem('rys:bedtime');
        if (b && /^\d{2}:\d{2}$/.test(b)) setBed(b);
      } catch {}
    };
    read();
    window.addEventListener('rys:bedtime', read);
    return () => window.removeEventListener('rys:bedtime', read);
  }, []);
  const [h, m] = bed.split(':').map(Number);
  const t = (((h * 60 + m - 90) % 1440) + 1440) % 1440;
  const hh = Math.floor(t / 60);
  const label = `${hh % 12 === 0 ? 12 : hh % 12}:${String(t % 60).padStart(2, '0')} ${hh < 12 ? 'am' : 'pm'}`;
  return (
    <p className="mt-6 inline-flex flex-wrap items-baseline gap-x-2 rounded-full border border-line bg-surface px-5 py-2.5">
      <span className="text-muted">Tonight:</span>
      <span className="text-ink">overhead lights off at {label}.</span>
      <a href="#tonight" className="text-gold">Set your bedtime</a>
    </p>
  );
}
