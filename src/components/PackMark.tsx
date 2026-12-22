'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { LAST_PIECE_KEY, ownerCookie } from '@/lib/owner';

/** Rendered on every pack page: notes that this device has the pack, and which piece was open last. */
export function PackMark({ title }: { title?: string }) {
  const path = usePathname();
  useEffect(() => {
    const c = ownerCookie(true);
    document.cookie = `${c.name}=${c.value}; path=${c.path}; max-age=${c.maxAge}; samesite=${c.sameSite}`;
    document.documentElement.setAttribute('data-owner', '');
    if (!title) return;
    try { localStorage.setItem(LAST_PIECE_KEY, JSON.stringify({ href: path, title })); } catch { /* private mode */ }
  }, [path, title]);
  return null;
}
