'use client';

import { useEffect, useState } from 'react';
import { useBedtime, minutesOf } from '@/lib/bedtime';

type Window = { start: number; organ: string; element: string; classical: string; rhyme?: string; night: boolean };

// Twelve two-hour windows, starting at 11 pm. The night half carries both maps;
// the day half is named only, since this reset is about the night.
const WINDOWS: Window[] = [
  { start: 23, organ: 'Gallbladder', element: 'Wood', night: true, classical: 'Decision, courage and release; the beginning of the deep, regenerative descent.', rhyme: 'The deepest slow-wave sleep of the night, and the brain’s overnight clearing and repair.' },
  { start: 1, organ: 'Liver', element: 'Wood', night: true, classical: 'Restoration of yin; the Blood comes home; the hun, the dreaming soul, returns to rest in the Liver. When Liver Blood or yin runs thin, the hun has no settled place and the sleeper surfaces, wired.', rhyme: 'The classic 3am wake. The liver is metabolically busy overnight, melatonin is near its peak, and blood glucose and cortisol are most easily tipped.' },
  { start: 3, organ: 'Lung', element: 'Metal', night: true, classical: 'The po, the bodily, instinctual soul; grief and letting go; the first breath of the new day.', rhyme: 'Cortisol begins its gentle pre-dawn rise. A common waking hour for grief and low mood.' },
  { start: 5, organ: 'Large Intestine', element: 'Metal', night: true, classical: 'Letting go of yesterday; elimination; setting the day’s rhythm. The hour the tradition says to rise.', rhyme: 'The morning cortisol peak, the bowels waking, and the best window to meet daylight and set the clock for the day.' },
  { start: 7, organ: 'Stomach', element: 'Earth', night: false, classical: 'The window built for the day’s real meal.' },
  { start: 9, organ: 'Spleen', element: 'Earth', night: false, classical: 'Turning the meal into fuel for the day.' },
  { start: 11, organ: 'Heart', element: 'Fire', night: false, classical: 'Yang at its height around noon.' },
  { start: 13, organ: 'Small Intestine', element: 'Fire', night: false, classical: 'Sorting the clear from the unclear.' },
  { start: 15, organ: 'Bladder', element: 'Water', night: false, classical: 'The afternoon turn toward the evening.' },
  { start: 17, organ: 'Kidney', element: 'Water', night: false, classical: 'Storing; the day begins to draw inward.' },
  { start: 19, organ: 'Pericardium', element: 'Fire', night: true, classical: 'The “heart protector”: warmth, intimacy, social ease. The hour to be with people you love, or to soften from the day.', rhyme: 'Winding down. Core temperature begins its slow fall; the evening lull before melatonin rises.' },
  { start: 21, organ: 'San Jiao, Triple Burner', element: 'Fire', night: true, classical: 'The passageway: the in-between space that moves fluid, warmth and qi through the whole body. A threshold hour, neither day nor deep night.', rhyme: 'The gate into sleep. Melatonin climbs if the evening has been dim; the body hands over from day systems to night ones.' },
];

const fmt = (h: number) => {
  const hh = ((h + 11) % 12) + 1;
  return `${hh}${h < 12 ? 'am' : 'pm'}`;
};
const indexAt = (hour: number) => WINDOWS.findIndex((w) => (hour - w.start + 24) % 24 < 2);

// Midnight at the top, running clockwise. Angle for an hour of the day:
const angle = (h: number) => (h / 24) * 2 * Math.PI - Math.PI / 2;
const pt = (h: number, r: number) => [100 + r * Math.cos(angle(h)), 100 + r * Math.sin(angle(h))];

function arc(h0: number, h1: number, r0: number, r1: number) {
  const [a, b] = pt(h0, r1);
  const [c, d] = pt(h1, r1);
  const [e, f] = pt(h1, r0);
  const [g, k] = pt(h0, r0);
  return `M${a} ${b} A${r1} ${r1} 0 0 1 ${c} ${d} L${e} ${f} A${r0} ${r0} 0 0 0 ${g} ${k} Z`;
}

export function OrganClock() {
  const { bedtime, isSet } = useBedtime();
  const [now, setNow] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => { const d = new Date(); setNow(d.getHours() + d.getMinutes() / 60); };
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, []);

  const current = now === null ? -1 : indexAt(Math.floor(now));
  const shown = picked ?? (current >= 0 ? current : 1);
  const w = WINDOWS[shown];
  const bed = minutesOf(bedtime) / 60;

  return (
    <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-12">
      <figure>
        <svg viewBox="-16 -12 232 224" className="mx-auto h-auto w-full max-w-[26rem]" role="group" aria-label="The organ clock. Tap a window to read it.">
          {WINDOWS.map((win, i) => {
            const on = i === shown;
            const isNow = i === current;
            const [lx, ly] = pt(win.start + 1, 70);
            return (
              <g key={win.organ}>
                <path
                  d={arc(win.start, win.start + 2, 48, 92)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${fmt(win.start)} to ${fmt((win.start + 2) % 24)}, ${win.organ}${isNow ? ', now' : ''}`}
                  aria-pressed={on}
                  onClick={() => setPicked(i)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPicked(i); } }}
                  className="cursor-pointer outline-none focus-visible:stroke-[rgb(var(--rys-ink))]"
                  fill={on ? 'rgb(var(--rys-ornament) / 0.55)' : win.night ? 'rgb(var(--rys-ornament) / 0.2)' : 'rgb(var(--rys-surface))'}
                  stroke="rgb(var(--rys-line))"
                  strokeWidth="1"
                />
                <text x={lx} y={ly + 3} textAnchor="middle" fontSize={win.organ.length > 9 ? 6.6 : 7.5} fill={win.night ? 'rgb(var(--rys-ink))' : 'rgb(var(--rys-muted))'} pointerEvents="none" fontFamily="var(--rys-font-sans)">
                  {win.organ.split(',')[0].replace('Large Intestine', 'L. Intestine').replace('Small Intestine', 'S. Intestine')}
                </text>
                {isNow ? <circle cx={pt(win.start + 1, 86)[0]} cy={pt(win.start + 1, 86)[1]} r="2.6" fill="rgb(var(--rys-ink))" pointerEvents="none" /> : null}
              </g>
            );
          })}
          {[0, 6, 12, 18].map((h) => {
            const [x, y] = pt(h, h === 0 || h === 12 ? 100 : 104);
            return <text key={h} x={x} y={y + 3} textAnchor="middle" fontSize="6.5" fill="rgb(var(--rys-muted))" fontFamily="var(--rys-font-sans)">{h === 0 ? 'midnight' : h === 12 ? 'noon' : fmt(h)}</text>;
          })}
          {now !== null ? (
            <line x1="100" y1="100" x2={pt(now, 46)[0]} y2={pt(now, 46)[1]} stroke="rgb(var(--rys-ink))" strokeWidth="1.6" strokeLinecap="round" />
          ) : null}
          {isSet ? (
            <g pointerEvents="none">
              <line x1={pt(bed, 44)[0]} y1={pt(bed, 44)[1]} x2={pt(bed, 94)[0]} y2={pt(bed, 94)[1]} stroke="rgb(var(--rys-gold))" strokeWidth="1.2" strokeDasharray="2 2" />
            </g>
          ) : null}
          <circle cx="100" cy="100" r="3" fill="rgb(var(--rys-ink))" />
        </svg>
        <figcaption className="mt-3 text-center text-[0.9rem] text-muted">
          The hand shows the time where you are now{isSet ? ', and the dashed line your bedtime' : ''}. The shaded half is the night.
        </figcaption>
      </figure>

      <div aria-live="polite" className="rounded-2xl border border-line bg-canvas px-5 py-5 sm:px-6">
        <p className="text-[0.95rem] text-muted">
          {fmt(w.start)} to {fmt((w.start + 2) % 24)}
          {shown === current ? ', now' : ''}
        </p>
        <h3 className="mt-1 text-[1.7rem]">{w.organ} <span className="text-muted">({w.element})</span></h3>
        <p className="mt-4 text-[0.85rem] text-muted">The classical reading</p>
        <p className="mt-1">{w.classical}</p>
        {w.rhyme ? (
          <>
            <p className="mt-4 text-[0.85rem] text-muted">The physiological rhyme</p>
            <p className="mt-1">{w.rhyme}</p>
          </>
        ) : (
          <p className="mt-4 text-[0.95rem] text-muted">A daytime window. The reset is about the night half; tap a shaded window.</p>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          {WINDOWS.filter((x) => x.night).map((x) => {
            const i = WINDOWS.indexOf(x);
            return (
              <button key={x.organ} type="button" onClick={() => setPicked(i)} aria-pressed={i === shown}
                className={`min-h-[var(--rys-touch)] rounded-full border px-3 text-[0.9rem] ${i === shown ? 'border-ink text-ink' : 'border-line text-muted'}`}>
                {fmt(x.start)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
