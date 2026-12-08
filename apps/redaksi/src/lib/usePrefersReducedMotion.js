import {useSyncExternalStore} from 'react';

const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => reducedQuery.matches;
function watchMotion(change) {
  reducedQuery.addEventListener('change', change);
  return () => reducedQuery.removeEventListener('change', change);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(watchMotion, reduced);
}
