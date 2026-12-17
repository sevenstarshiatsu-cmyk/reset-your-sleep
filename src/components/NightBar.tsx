'use client';

import { useEffect, useState } from 'react';

/**
 * Shown when the page opens in the small hours (see lightScript): the night
 * section comes first and the rest is folded away until the reader asks.
 */
export function NightBar() {
  const [on, setOn] = useState(false);
  useEffect(() => { setOn(document.documentElement.hasAttribute('data-nightview')); }, []);
  if (!on) return null;
  function showAll() {
    try { sessionStorage.setItem('rys:fullpage', '1'); } catch {}
    document.documentElement.removeAttribute('data-nightview');
    setOn(false);
  }
  return (
    <div className="mb-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3">
      <p className="text-muted">Opened in the night, so this comes first.</p>
      <button type="button" onClick={showAll} className="inline-flex min-h-[var(--rys-touch)] items-center px-2 text-gold">
        Show the whole page
      </button>
    </div>
  );
}
