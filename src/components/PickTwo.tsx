'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MENU } from '@/content/menu';
import { MAX_CHANGES, loadPlanner, savePlanner, type PlannerState, EMPTY_PLANNER } from '@/lib/fortnight';

/**
 * Page one of the strategies, as a menu. The reader may hold two at a time:
 * choosing a third asks them to let one go first. The choice is kept on the
 * device and carried to the fortnight planner.
 */
export function PickTwo() {
  const [state, setState] = useState<PlannerState>(EMPTY_PLANNER);
  const [ready, setReady] = useState(false);
  const [full, setFull] = useState(false);

  useEffect(() => { setState(loadPlanner()); setReady(true); }, []);

  const running = state.current;
  const picks = running ? running.changes : state.picks;

  function toggle(id: string) {
    if (running) return;
    let next = state.picks;
    if (next.includes(id)) next = next.filter((p) => p !== id);
    else if (next.length >= MAX_CHANGES) { setFull(true); return; }
    else next = [...next, id];
    setFull(false);
    const s = { ...state, picks: next };
    setState(s);
    savePlanner(s);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
      <div className="space-y-6">
        {MENU.map((g) => (
          <fieldset key={g.group} className="rounded-2xl border border-line bg-canvas px-4 py-4 sm:px-5">
            <legend className="px-1 font-serif text-[1.35rem] leading-snug text-ink">{g.group}</legend>
            <div className="mt-1 grid gap-0.5">
              {g.items.map((m) => {
                const on = picks.includes(m.id);
                return (
                  <label key={m.id} className={`grid min-h-[var(--rys-touch)] cursor-pointer grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-3 rounded-xl px-1 py-2 ${on ? 'bg-[rgb(var(--rys-ornament)/0.16)]' : ''}`}>
                    <input type="checkbox" className="rys-check mt-0.5" checked={on} disabled={!ready || !!running} onChange={() => toggle(m.id)} />
                    <span>
                      <span className="text-ink">{m.text}</span>{' '}
                      <span className="text-[0.9rem] text-muted">{m.when}.</span>
                      {m.note ? <span className="block text-[0.9rem] text-muted">{m.note}</span> : null}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="lg:sticky lg:top-8 lg:self-start">
        <div aria-live="polite" className="rounded-2xl border border-gold/60 bg-surface px-5 py-5 sm:px-6">
          <h3 className="text-[1.5rem]">Pick two, and hold them</h3>
          {running ? (
            <p className="mt-2">You have a fortnight under way with the two marked here. Finish it before you choose again.</p>
          ) : picks.length === 0 ? (
            <p className="mt-2 text-muted">Tick the two you will hold for a fortnight. If you are not sure, the first of &ldquo;Tonight&rdquo; and the first of &ldquo;Tomorrow morning&rdquo; carry the most weight for most people.</p>
          ) : (
            <p className="mt-2">{picks.length === 1 ? 'One chosen. One more, or start with one.' : 'Two chosen. That is the fortnight.'}</p>
          )}
          {full ? <p className="mt-2 text-ink">Two is the limit on purpose. Untick one to swap.</p> : null}
          <Link
            href="/pack/planner"
            aria-disabled={!picks.length}
            className={`rys-primary mt-4 inline-flex min-h-[3rem] items-center rounded-full bg-ink px-7 text-canvas no-underline ${picks.length ? '' : 'pointer-events-none opacity-40'}`}
          >
            {running ? 'Open my fortnight' : 'Take these to the planner'}
          </Link>
          <p className="mt-3 text-[0.85rem] text-muted">Your choices stay in this browser on this device.</p>
        </div>
      </div>
    </div>
  );
}
