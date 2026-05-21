import { useEffect, useState } from 'react';
import { useStore } from '../store/rootStore';

/**
 * Hydration gate for the persisted Zustand store.
 *
 * `persist` rehydrates from `localStorage` asynchronously on the client. Until
 * that completes the store holds slice defaults — rendering then would flash
 * pre-hydration UI (e.g. "NO INTENTION SET" before the saved intention loads).
 *
 * Returns `true` once rehydration has finished. AppShell shows a boot splash
 * until then. Falls back to `true` defensively if the store has no persist
 * API (e.g. SSR / tests) so the app never deadlocks behind the gate.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState<boolean>(() =>
    useStore.persist.hasHydrated(),
  );

  useEffect(() => {
    if (hydrated) return;
    const unsubFinish = useStore.persist.onFinishHydration(() => setHydrated(true));
    // Re-check synchronously in case hydration completed between render + effect.
    if (useStore.persist.hasHydrated()) setHydrated(true);
    return unsubFinish;
  }, [hydrated]);

  return hydrated;
}
