'use client';

import { useEffect, useRef, useState } from 'react';

type Chapter = readonly [href: string, label: string];

/**
 * The contents of a long read. The list sits at the top of the page; once it
 * has scrolled away a small Contents button takes its place, and on very wide
 * screens a slim list stands in the margin instead.
 */
export function Contents({ chapters }: { chapters: readonly Chapter[] }) {
  const top = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const [past, setPast] = useState(false);
  const [now, setNow] = useState('');

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      setPast((top.current?.getBoundingClientRect().bottom ?? 1) < 0);
      let current = '';
      for (const [href] of chapters) {
        const el = document.getElementById(href.slice(1));
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = href;
      }
      setNow(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [chapters]);

  return (
    <>
      <nav ref={top} aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
        {chapters.map(([href, label]) => (
          <a key={href} href={href} className="inline-flex min-h-[var(--rys-touch)] items-center rounded-full border border-line px-4 text-[0.95rem] text-ink no-underline">{label}</a>
        ))}
      </nav>
      {past ? (
        <>
          <button
            type="button"
            onClick={() => sheet.current?.showModal()}
            aria-haspopup="dialog"
            className="no-print fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-10 min-h-[var(--rys-touch)] rounded-full border border-ink bg-canvas px-5 text-[0.95rem] text-ink 2xl:hidden"
          >
            Contents
          </button>
          <nav aria-label="Contents" className="fixed left-6 top-1/3 z-10 hidden w-40 2xl:block">
            <ol className="border-l border-line">
              {chapters.map(([href, label]) => (
                <li key={href}>
                  <a href={href} aria-current={now === href ? 'true' : undefined} className="-ml-px flex min-h-[2.25rem] items-center border-l-2 border-transparent pl-3 text-[0.9rem] text-muted no-underline aria-[current=true]:border-gold aria-[current=true]:text-ink">{label}</a>
                </li>
              ))}
            </ol>
          </nav>
        </>
      ) : null}
      <dialog ref={sheet} aria-label="Contents" className="rys-sheet" onClick={(e) => { if (e.target === sheet.current) sheet.current?.close(); }}>
        <div className="px-5 pb-6 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[1.5rem]">Contents</h2>
            <button type="button" onClick={() => sheet.current?.close()} className="min-h-[var(--rys-touch)] rounded-full border border-ink px-4 text-[0.95rem] text-ink">Close</button>
          </div>
          <ol className="mt-2">
            {chapters.map(([href, label]) => (
              <li key={href} className="border-t border-line">
                <a href={href} onClick={() => sheet.current?.close()} aria-current={now === href ? 'true' : undefined} className="flex min-h-[3rem] items-center text-ink no-underline aria-[current=true]:text-gold">{label}</a>
              </li>
            ))}
          </ol>
        </div>
      </dialog>
    </>
  );
}
