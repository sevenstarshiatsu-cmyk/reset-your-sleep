'use client';

import { useEffect, useState } from 'react';

const KEY = 'rys:bedtime';
export const DEFAULT_BEDTIME = '22:30';

/** The reader's bedtime, shared by every part of the page and kept on the device. */
export function useBedtime() {
  const [bedtime, setState] = useState(DEFAULT_BEDTIME);
  const [isSet, setIsSet] = useState(false);
  useEffect(() => {
    const read = () => {
      try {
        const b = localStorage.getItem(KEY);
        if (b && /^\d{2}:\d{2}$/.test(b)) { setState(b); setIsSet(true); }
      } catch { /* storage unavailable */ }
    };
    read();
    window.addEventListener('rys:bedtime', read);
    return () => window.removeEventListener('rys:bedtime', read);
  }, []);
  const setBedtime = (v: string) => {
    if (!/^\d{2}:\d{2}$/.test(v)) return;
    try { localStorage.setItem(KEY, v); } catch {}
    setState(v);
    setIsSet(true);
    window.dispatchEvent(new Event('rys:bedtime'));
  };
  return { bedtime, isSet, setBedtime };
}

export function minutesOf(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

/** "9:00 pm" for the time a number of minutes before bedtime. */
export function clockAt(bedtime: string, minutesBefore: number) {
  const total = (((minutesOf(bedtime) - minutesBefore) % 1440) + 1440) % 1440;
  const hh = Math.floor(total / 60);
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${String(total % 60).padStart(2, '0')} ${hh < 12 ? 'am' : 'pm'}`;
}

/** Minutes from now until bedtime, between -720 and 720. */
export function minutesToBed(bedtime: string, now = new Date()) {
  const d = minutesOf(bedtime) - (now.getHours() * 60 + now.getMinutes());
  return ((d + 720 + 1440) % 1440) - 720;
}
