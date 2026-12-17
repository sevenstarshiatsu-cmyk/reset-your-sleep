'use client';

import { useRef, useState } from 'react';

/**
 * A plain player. The file is fetched whole and played from memory, so once it
 * has been played (or saved for offline use) it works in flight mode too.
 */
export function AudioPlayer({ src, title, note }: { src: string; title: string; note: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'playing' | 'paused'>('idle');

  async function toggle() {
    const a = ref.current;
    if (!a) return;
    if (state === 'playing') { a.pause(); setState('paused'); return; }
    if (!a.src) {
      setState('loading');
      try {
        const blob = await (await fetch(src)).blob();
        a.src = URL.createObjectURL(blob);
      } catch { a.src = src; }
    }
    await a.play().catch(() => {});
    setState('playing');
  }

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface px-4 py-4">
      <button
        type="button"
        onClick={toggle}
        aria-label={state === 'playing' ? `Pause ${title}` : `Play ${title}`}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink text-ink"
      >
        {state === 'playing' ? (
          <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" fill="currentColor" /></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4 L16 10 L6 16 Z" fill="currentColor" /></svg>
        )}
      </button>
      <span className="min-w-0">
        <span className="block font-serif text-[1.3rem] leading-tight text-ink">{title}</span>
        <span className="block text-[0.9rem] text-muted">{state === 'loading' ? 'Loading…' : note}</span>
      </span>
      <audio ref={ref} preload="none" onEnded={() => setState('idle')} />
    </div>
  );
}
