import type { StateCreator } from 'zustand';
import type { IntentionState } from '../../types';

/**
 * Implementation Intention slice — the operator's pre-committed first action.
 * Single active IF/THEN with a supersede history (MVP scope; stage-scoped
 * intentions deferred to Phase 1). Rendered in BottomStatusBar + Dashboard.
 */
export interface IntentionSlice {
  intention: IntentionState;
  /**
   * Set the active intention. Any prior `current` is pushed to history with a
   * `supersededAt` timestamp. Both clauses are stored uppercase-trimmed; the
   * canonical render is `WHEN <ifClause> → <thenClause>`.
   */
  setIntention: (ifClause: string, thenClause: string) => void;
}

export const createIntentionSlice: StateCreator<IntentionSlice> = (set) => ({
  intention: {
    history: [],
  },
  setIntention: (ifClause, thenClause) =>
    set((s) => {
      const now = new Date().toISOString();
      const prev = s.intention.current;
      const history = prev
        ? [
            ...s.intention.history,
            { ...prev, setAt: prev.updatedAt, supersededAt: now },
          ]
        : s.intention.history;
      return {
        intention: {
          current: {
            ifClause: ifClause.trim(),
            thenClause: thenClause.trim(),
            updatedAt: now,
          },
          history,
        },
      };
    }),
});
