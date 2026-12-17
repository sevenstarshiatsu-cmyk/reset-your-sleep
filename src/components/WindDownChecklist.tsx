'use client';

import { useEffect, useState } from 'react';
import { Tier } from './Tier';
import { useBedtime, clockAt, minutesToBed } from '@/lib/bedtime';
import { MOMENTS, ALL_NIGHT, type Item } from '@/content/windDown';

// A night runs noon to noon, so ticks made after midnight still count for
// the evening they belong to, and the list is fresh again by the next dusk.
function nightKey(now = new Date()) {
  const d = new Date(now.getTime() - 12 * 3600_000);
  const p = (n: number) => String(n).padStart(2, '0');
  return `rys:winddown:${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Which moment the reader is in now, if the evening has begun. */
function currentMoment(bedtime: string) {
  const left = minutesToBed(bedtime);
  if (left > 105 || left < -60) return null;
  let id: string | null = null;
  for (const m of MOMENTS) if (m.minutesBefore >= left) id = m.id;
  return id;
}

function ItemBody({ item }: { item: Item }) {
  return (
    <div>
      <p>{item.action}{item.after}</p>
      <details className="group mt-1">
        <summary className="inline-flex min-h-[2.25rem] cursor-pointer list-none items-center gap-1.5 text-[0.9rem] text-gold [&::-webkit-details-marker]:hidden">
          Why
          <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none">
            <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </summary>
        <p className="pb-1 text-[0.95rem] leading-snug text-muted">{item.why}</p>
        <p className="mt-1.5"><Tier kind={item.tier} /></p>
      </details>
    </div>
  );
}

export function WindDownChecklist() {
  const { bedtime } = useBedtime();
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(nightKey()) || '{}'));
      // Tidy away earlier nights so nothing piles up on the device.
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        if (k && k.startsWith('rys:winddown:') && k !== nightKey()) localStorage.removeItem(k);
      }
    } catch { /* storage unavailable: the list still works for this visit */ }
  }, []);

  useEffect(() => {
    const tick = () => setNow(currentMoment(bedtime));
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, [bedtime]);

  function toggle(id: string) {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try { localStorage.setItem(nightKey(), JSON.stringify(next)); } catch {}
      return next;
    });
  }

  const allDone = MOMENTS.every((m) => done[m.id]);

  return (
    <div>
      <ol className="overflow-hidden rounded-2xl border border-line" aria-label="Tonight's wind-down">
        {MOMENTS.map((m, i) => {
          const checked = !!done[m.id];
          const here = now === m.id && !checked;
          // Each moment sits a shade further into the dark than the one before.
          const shade = (i / (MOMENTS.length - 1)) * 0.07;
          const time = m.minutesBefore === 0 ? `${clockAt(bedtime, 0)}, in bed` : clockAt(bedtime, m.minutesBefore);
          return (
            <li key={m.id} className="border-t border-line first:border-t-0" style={{ backgroundColor: `rgb(var(--rys-deep) / ${shade})` }}>
              <div className="flex items-start gap-4 px-4 py-4 sm:px-5">
                <input
                  id={`${m.id}-tick`}
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(m.id)}
                  className="rys-check mt-1.5 shrink-0"
                  aria-label={`${m.name}, done`}
                />
                <div className="min-w-0 flex-1">
                  <label htmlFor={`${m.id}-tick`} className="flex cursor-pointer flex-wrap items-baseline gap-x-3">
                    <span className={`font-serif text-[1.3rem] ${checked ? 'text-muted' : 'text-ink'}`}>{time}</span>
                    <span className={checked ? 'text-muted' : 'text-ink'}>{m.name}</span>
                    {checked ? <span className="ml-auto text-[0.85rem] text-muted">Done</span> : null}
                    {here ? <span className="ml-auto rounded-full bg-[rgb(var(--rys-ornament)/0.25)] px-2.5 py-0.5 text-[0.8rem] text-ink">Now</span> : null}
                  </label>
                  {/* Ticking folds the moment away, so the evening visibly closes behind you. */}
                  <div
                    className="grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none"
                    style={{ gridTemplateRows: checked ? '0fr' : '1fr', opacity: checked ? 0 : 1 }}
                    aria-hidden={checked}
                    {...((checked ? { inert: '' } : {}) as Record<string, string>)}
                  >
                    <div className="min-h-0 space-y-3 overflow-hidden pt-2">
                      {m.items.map((it) => <ItemBody key={it.action} item={it} />)}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {allDone ? (
        <div className="mt-5 px-1">
          <p className="font-serif text-[1.5rem] text-ink">That is the evening closed. Goodnight.</p>
          <p className="mt-1 text-muted">
            In the morning, note how the night went in <a href="#day-2-log" className="text-gold">your sleep log</a>.
          </p>
        </div>
      ) : null}

      <div className="mt-6 rounded-2xl border border-dashed border-line px-4 py-4 sm:px-5">
        <p className="text-[0.9rem] text-muted">All night, set up once</p>
        <div className="mt-1"><ItemBody item={ALL_NIGHT} /></div>
      </div>

      <p className="mt-4 text-[0.9rem] text-muted">
        Your ticks and bedtime stay on this device. Nothing is sent anywhere, and the list clears itself by tomorrow afternoon.
      </p>
    </div>
  );
}
