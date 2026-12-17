'use client';

import { useState } from 'react';

/** Hands the page to the phone's own share sheet, or copies the link. No tracking. */
export function ShareButton() {
  const [copied, setCopied] = useState(false);
  async function share() {
    const url = location.origin + location.pathname;
    const data = { title: 'The evening wind-down', text: 'A calm plan for the ninety minutes before bed, from a free five-day sleep reset.', url };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch { /* the reader closed the share sheet */ }
  }
  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex min-h-[var(--rys-touch)] items-center gap-2 rounded-full border border-ink px-6 text-ink"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 10V2M5 4.5 8 1.5l3 3M3 8v5.5h10V8" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <span aria-live="polite">{copied ? 'Link copied' : 'Send this page to a friend'}</span>
    </button>
  );
}
