'use client';

import { useState } from 'react';
import { CONTACT_EMAIL } from '@/content/links';

/**
 * Asks for the address the pack was bought with and has a sign-in link sent
 * to it. The answer reads the same whether or not the address is a buyer's.
 */
export function SignInForm({ next }: { next: string }) {
  const [email, setEmail] = useState('');
  const [trap, setTrap] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error' | 'not-ready'>('idle');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch('/api/pack/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, next, website: trap }),
      });
      if (res.status === 503) return setState('not-ready');
      setState(res.ok ? 'sent' : 'error');
    } catch { setState('error'); }
  }

  if (state === 'sent') {
    return (
      <div role="status" className="rounded-2xl border border-gold/60 bg-surface px-5 py-5 sm:px-7">
        <h2 className="text-[1.6rem]">Check your email</h2>
        <p className="mt-2">
          If that address has the Full Pack, a sign-in link is on its way from {CONTACT_EMAIL}. It works for thirty
          minutes. Open it on this device and you stay signed in here for about three months.
        </p>
        <p className="mt-2 text-muted">
          Nothing after a few minutes? Check the address is the one you bought with, look in spam, or write to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold">{CONTACT_EMAIL}</a>.
        </p>
        <button type="button" onClick={() => setState('idle')} className="mt-2 min-h-[var(--rys-touch)] text-muted">Use a different address</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-line bg-surface px-5 py-5 sm:px-7">
      <label htmlFor="pack-email" className="block font-serif text-[1.4rem] text-ink">The email you bought the pack with</label>
      <input
        id="pack-email" type="email" name="email" required autoComplete="email" inputMode="email"
        value={email} onChange={(e) => setEmail(e.target.value)}
        className="mt-3 block min-h-[3rem] w-full rounded-xl border border-line bg-canvas px-3 text-ink"
      />
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
      </div>
      <button type="submit" disabled={state === 'sending'} className="rys-primary mt-4 inline-flex min-h-[3rem] items-center rounded-full bg-ink px-7 text-canvas disabled:opacity-60">
        {state === 'sending' ? 'Sending' : 'Email me a sign-in link'}
      </button>
      <div aria-live="polite">
        {state === 'error' ? <p className="mt-3 text-ink">That did not go through. Check the address and try again.</p> : null}
        {state === 'not-ready' ? (
          <p className="mt-3 text-ink">
            Sign-in by email is not switched on yet. Write to <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold">{CONTACT_EMAIL}</a> and Steven will send you a link.
          </p>
        ) : null}
      </div>
      <p className="mt-4 text-[0.85rem] text-muted">
        No password and no account. Your address is checked against the list of pack owners, used to send the link
        through our email service, and not kept by this site. Signing in sets two cookies on this device: one holds an expiry date, the
        other only notes that this device has the pack. Neither says anything about you.
      </p>
    </form>
  );
}
