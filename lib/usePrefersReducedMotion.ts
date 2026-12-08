'use client';

import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

// Hydration-safe replacement for framer-motion's useReducedMotion: the server snapshot
// (and the hydration render) is always false, so markup matches; React then re-renders
// with the real preference. framer's hook returns the live value during hydration, which
// produced React error #418 for visitors with "reduce motion" enabled.
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
