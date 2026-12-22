'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { DAYS } from '@/content/days';
import { LAST_PIECE_KEY } from '@/lib/owner';

const TOOLS = [
  { href: '/log', title: 'Two-week sleep log' },
  { href: '/night', title: 'Awake in the night' },
  { href: '/morning-light#timer', title: 'Morning light timer' },
];

const row = 'flex min-h-[var(--rys-touch)] items-center gap-4 text-ink no-underline aria-[current=page]:text-gold';

/** The phone and tablet menu: every free page, the tools, and the way to the pack. */
export function SiteMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const [byHand, setByHand] = useState(false);
  const [last, setLast] = useState<{ href: string; title: string } | null>(null);

  const close = () => ref.current?.close();
  useEffect(() => { ref.current?.close(); }, [path]);

  function open() {
    const mode = window.__rys?.read().mode;
    setByHand(Boolean(mode) && mode !== 'auto');
    try {
      const l = JSON.parse(localStorage.getItem(LAST_PIECE_KEY) || 'null');
      setLast(l && typeof l.title === 'string' && /^\/pack\/[a-z0-9-]+$/.test(l.href) ? l : null);
    } catch { setLast(null); }
    ref.current?.showModal();
  }

  return (
    <>
      <button type="button" onClick={open} aria-haspopup="dialog" className="min-h-[var(--rys-touch)] rounded-full border border-ink px-4 text-[0.95rem] text-ink">
        Menu
      </button>
      <dialog ref={ref} aria-label="Menu" className="rys-menu" onClick={(e) => { if (e.target === ref.current) close(); }}>
        <div className="flex min-h-full flex-col">
          <div className="flex items-center justify-between px-5 pb-2 pt-4 sm:px-8">
            <Link href="/" onClick={close} className="font-serif text-[1.35rem] leading-none text-ink no-underline">Reset Your Sleep</Link>
            <button type="button" onClick={close} className="min-h-[var(--rys-touch)] rounded-full border border-ink px-4 text-[0.95rem] text-ink">Close</button>
          </div>
          <nav aria-label="Everything in the reset" className="px-5 sm:px-8">
            <h2 className="border-t border-line pt-4 font-sans text-[0.9rem] font-semibold tracking-normal text-gold">The five-day reset, free</h2>
            <ul>
              {DAYS.map((d) => (
                <li key={d.n}>
                  <Link href={d.href} onClick={close} aria-current={path === d.href ? 'page' : undefined} className={row}>
                    <span className="w-12 shrink-0 text-[0.95rem] text-muted">{d.label}</span>
                    {d.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-3 border-t border-line pt-4 font-sans text-[0.9rem] font-semibold tracking-normal text-gold">Tools</h2>
            <ul>
              {TOOLS.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} onClick={close} aria-current={path === t.href ? 'page' : undefined} className={row}>{t.title}</Link>
                </li>
              ))}
            </ul>
            {byHand ? (
              <button
                type="button"
                onClick={() => { window.dispatchEvent(new Event('rys:follow-evening')); setByHand(false); }}
                className="mt-3 flex min-h-[var(--rys-touch)] w-full items-center border-t border-line pt-2 text-left text-gold underline decoration-1 underline-offset-4"
              >
                Let the light follow the evening again
              </button>
            ) : null}
          </nav>
          <div className="rys-mast mt-auto px-5 py-5 sm:px-8">
            <div className="rys-not-owner">
              <p className="text-[0.9rem] font-semibold text-gold">The Full Pack, $29 AUD</p>
              <p className="mt-1 font-serif text-[1.45rem] leading-tight text-ink">For the nights after the reset</p>
              <p className="mt-1 flex flex-wrap gap-x-6">
                <Link href="/full-pack" onClick={close} className="inline-flex min-h-[var(--rys-touch)] items-center text-gold">See what is inside</Link>
                <Link href="/pack/sign-in" onClick={close} className="inline-flex min-h-[var(--rys-touch)] items-center text-gold">Already have it? Sign in</Link>
              </p>
            </div>
            <div className="rys-owner">
              <p className="text-[0.9rem] font-semibold text-gold">Your Full Pack</p>
              {last ? (
                <p className="mt-1 font-serif text-[1.45rem] leading-tight">
                  <Link href={last.href} onClick={close} className="text-ink no-underline">Pick up where you left off: {last.title}</Link>
                </p>
              ) : null}
              <Link href="/pack" onClick={close} className="mt-1 inline-flex min-h-[var(--rys-touch)] items-center text-gold">Open the Full Pack</Link>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
