'use client';

import { useEffect } from 'react';

/** Registers the offline helper, so the page and its audio open in flight mode. */
export function Offline() {
  useEffect(() => {
    if (!('serviceWorker' in navigator) || process.env.NODE_ENV !== 'production') return;
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);
  return null;
}
