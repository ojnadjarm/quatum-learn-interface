import type { StateCreator } from 'zustand';
import { makeId } from '../../lib/ids';
import type { LogState } from '../../types';

/** A log entry without the store-assigned `id` / `createdAt`. */
export type LogEntryInput = Omit<LogState['entries'][number], 'id' | 'createdAt'>;

/**
 * Status Log slice — chronological SEALED / LOGGED / EVENT entries.
 *
 * `appendLogEntry` is the single write path; every SEAL gate auto-writes a
 * `sealed` entry through it (CLAUDE.md anti-click-and-leave mechanism #4 —
 * full paragraph required). Newest entry is prepended.
 */
export interface LogSlice {
  log: LogState;
  /** Prepend a log entry; assigns `id` + `createdAt`. */
  appendLogEntry: (entry: LogEntryInput) => void;
}

export const createLogSlice: StateCreator<LogSlice> = (set) => ({
  log: {
    entries: [],
  },
  appendLogEntry: (entry) =>
    set((s) => ({
      log: {
        entries: [
          { ...entry, id: makeId('log'), createdAt: new Date().toISOString() },
          ...s.log.entries,
        ],
      },
    })),
});
