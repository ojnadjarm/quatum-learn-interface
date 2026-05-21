import { useEffect, useState } from 'react';
import { useStore } from '../store/rootStore';

/**
 * `prefers-reduced-motion` resolver.
 *
 * Returns `true` when motion should be suppressed — either the OS sets
 * `prefers-reduced-motion: reduce`, OR the operator has flipped the in-app
 * `settings.reducedMotion` override (persisted to `qmp:v1`).
 *
 * Every looping / glitch animation in the app must gate on this hook.
 * CSS-only animations are also killed by the `@media (prefers-reduced-motion)`
 * block in `globals.css`; this hook covers JS-driven motion (glitch retrigger,
 * framer-motion variants, scanline mount).
 */
export function useReducedMotion(): boolean {
  const userOverride = useStore((s) => s.settings.reducedMotion);
  const [osPref, setOsPref] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setOsPref(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return osPref || userOverride;
}
