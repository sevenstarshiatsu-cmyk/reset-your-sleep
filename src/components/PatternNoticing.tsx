'use client';

import { useEffect, useState } from 'react';
import { PATTERNS } from '@/content/patterns';

const KEY = 'rys:pack:noticed';

/**
 * A noticing list for Why 3am. The reader ticks the lines that sound like
 * their own nights and sees those lines gathered under the section they came
 * from, with a link to what to try. No count, no score and no label: it shows
 * back what the reader noticed, in the reader's own ticks. Kept on the device.
 */
export function PatternNoticing() {
  const [ticked, setTicked] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { const v = localStorage.getItem(KEY); if (v) setTicked(JSON.parse(v)); } catch {}
    setReady(true);
  }, []);

  function toggle(id: string) {
    const next = { ...ticked, [id]: !ticked[id] };
    if (!next[id]) delete next[id];
    setTicked(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  }
  function clear() {
    setTicked({});
    try { localStorage.removeItem(KEY); } catch {}
  }

  const noticed = PATTERNS.map((p) => ({ p, lines: p.signs.filter((_, i) => ticked[`${p.key}:${i}`]) })).filter((x) => x.lines.length);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
      <div className="space-y-6">
        {PATTERNS.map((p) => (
          <fieldset key={p.key} className="rounded-2xl border border-line bg-canvas px-4 py-4 sm:px-5">
            <legend className="px-1 font-serif text-[1.25rem] leading-snug text-ink">{p.n}. {p.short}</legend>
            <div className="mt-1 grid gap-1">
              {p.signs.map((s, i) => {
                const id = `${p.key}:${i}`;
                return (
                  <label key={id} className="flex min-h-[var(--rys-touch)] cursor-pointer items-center gap-3 py-1">
                    <input type="checkbox" className="rys-check shrink-0" checked={!!ticked[id]} onChange={() => toggle(id)} disabled={!ready} />
                    <span>{s}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div aria-live="polite" className="lg:sticky lg:top-8 lg:self-start">
        <div className="rounded-2xl border border-gold/60 bg-surface px-5 py-5 sm:px-6">
          <h3 className="text-[1.5rem]">What you noticed</h3>
          {noticed.length === 0 ? (
            <p className="mt-2 text-muted">Tick any line that sounds like your nights. Most people find one or two sections do the talking.</p>
          ) : (
            <>
              <ul className="mt-3 space-y-5">
                {noticed.map(({ p, lines }) => (
                  <li key={p.key}>
                    <p className="text-[0.9rem] text-muted">Under &ldquo;{p.short}&rdquo; you ticked</p>
                    <ul className="mt-1 space-y-1">
                      {lines.map((l) => <li key={l} className="font-serif text-[1.15rem] leading-snug text-ink">{l}</li>)}
                    </ul>
                    <a href={p.doHref} className="mt-1 inline-flex min-h-[var(--rys-touch)] items-center text-gold">Read: {p.doLabel}</a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.9rem] text-muted">
                This is noticing, not a diagnosis, and it is yours to weigh. Two weeks of the log will tell you more
                than any list.
              </p>
              <button type="button" onClick={clear} className="mt-2 min-h-[var(--rys-touch)] text-muted">Clear my ticks</button>
            </>
          )}
          <p className="mt-3 text-[0.85rem] text-muted">Your ticks stay in this browser on this device. Nothing is sent anywhere.</p>
        </div>
      </div>
    </div>
  );
}
