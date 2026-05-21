import type { StateCreator } from 'zustand';
import type { SetupState } from '../../types';

/**
 * Setup slice — 5 admin tasks + the SEAL gate.
 *
 * A task is OPEN (no entry), LOGGED (evidence captured), or DEFERRED (Task 05
 * `[ SKIP FOR NOW ]`). DEFERRED counts toward the 5/5 SEAL gate as completed.
 * `sealSetup` flips `setup.sealed`, which `deriveStage` consumes to unlock
 * Calibration. Follows the `(set) => ({...})` pattern from `settingsSlice`.
 */
export interface SetupSlice {
  setup: SetupState;
  /** OPEN -> LOGGED. Stores text/URL evidence + completion timestamp. */
  logSetupTask: (taskId: string, evidence: string) => void;
  /** OPEN -> DEFERRED (Task 05 only). Optional evidence note. */
  deferSetupTask: (taskId: string, evidence?: string) => void;
  /** LOGGED/DEFERRED -> OPEN. Re-opens a task for evidence edit. */
  reopenSetupTask: (taskId: string) => void;
  /**
   * Commit Setup. Caller validates the gate (5/5 done, paragraph >= 40,
   * commit/URL non-empty) before invoking — this only writes state.
   */
  sealSetup: (input: { paragraph: string; commit: string; postUrl?: string }) => void;
}

export const createSetupSlice: StateCreator<SetupSlice> = (set) => ({
  setup: {
    tasks: {},
  },
  logSetupTask: (taskId, evidence) =>
    set((s) => ({
      setup: {
        ...s.setup,
        tasks: {
          ...s.setup.tasks,
          [taskId]: {
            status: 'logged',
            evidence: evidence.trim(),
            completedAt: new Date().toISOString(),
          },
        },
      },
    })),
  deferSetupTask: (taskId, evidence) =>
    set((s) => ({
      setup: {
        ...s.setup,
        tasks: {
          ...s.setup.tasks,
          [taskId]: {
            status: 'deferred',
            ...(evidence?.trim() ? { evidence: evidence.trim() } : {}),
            completedAt: new Date().toISOString(),
          },
        },
      },
    })),
  reopenSetupTask: (taskId) =>
    set((s) => {
      const { [taskId]: _removed, ...rest } = s.setup.tasks;
      return { setup: { ...s.setup, tasks: rest } };
    }),
  sealSetup: ({ paragraph, commit, postUrl }) =>
    set((s) => ({
      setup: {
        ...s.setup,
        sealed: {
          at: new Date().toISOString(),
          paragraph: paragraph.trim(),
          commit: commit.trim(),
          ...(postUrl?.trim() ? { postUrl: postUrl.trim() } : {}),
        },
      },
    })),
});
