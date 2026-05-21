import type { StateCreator } from 'zustand';
import type { CalibrationState, VerdictTag } from '../../types';

/**
 * Calibration slice — verdicts, notes, session state, binary outcomes, report.
 *
 * The session is a single in-progress study run persisted to `qmp:v1` so a
 * reload mid-session resumes the same exercise. `closeSession` increments the
 * closed-session counter that drives interleaved review (CLAUDE.md mechanism
 * #3 — every 6 sessions the Dashboard Hero swaps). `sealReport` flips
 * `report.sealed`, which `deriveStage` consumes to advance to `phase-1`.
 */
export interface CalibrationSlice {
  calibration: CalibrationState;
  /** Tag an exercise CLEAN / HOLD / FAIL (or null to clear) within a chapter. */
  tagExercise: (chapterId: string, exerciseId: string, tag: VerdictTag) => void;
  /** Undo a tag — sets the verdict back to null. */
  untagExercise: (chapterId: string, exerciseId: string) => void;
  /** Write the free-text note body for an exercise. */
  setExerciseNote: (exerciseId: string, text: string) => void;
  /** Flip the `THIS CLICKED` flag for an exercise (ship-queue signal). */
  toggleExerciseClicked: (exerciseId: string) => boolean;
  /** Begin / resume a session for a chapter. Resets the 90-min timebox cold. */
  startSession: (chapterId: string, timeboxMinutes: number) => void;
  /** Persist the live session cursor (exercise index + remaining ms + pause). */
  updateSession: (
    patch: Partial<NonNullable<CalibrationState['sessionState']>>,
  ) => void;
  /** Close the active session — clears `sessionState`, increments the counter. */
  closeSession: () => void;
  /** Record a binary step (step-3 / step-4) outcome. */
  recordBinaryOutcome: (
    step: 'step-3' | 'step-4',
    outcome: { pass: boolean; evidence: string },
  ) => void;
  /** Store a generated report (overwrites any prior draft). */
  setReport: (report: NonNullable<CalibrationState['report']>) => void;
  /** Seal the report — caller validates the gate first. Advances to Phase 1. */
  sealReport: (input: { paragraph: string; commit: string; postUrl?: string }) => void;
  /** Log a deferral of the interleaved-review session. */
  deferInterleave: () => void;
  /** Reset the interleave deferral counter (after running a review). */
  clearInterleaveDeferrals: () => void;
}

export const createCalibrationSlice: StateCreator<CalibrationSlice> = (set) => ({
  calibration: {
    verdicts: {},
    notes: {},
    binaryOutcomes: {},
    closedSessionCount: 0,
    interleaveDeferrals: 0,
  },

  tagExercise: (chapterId, exerciseId, tag) =>
    set((s) => ({
      calibration: {
        ...s.calibration,
        verdicts: {
          ...s.calibration.verdicts,
          [chapterId]: {
            ...(s.calibration.verdicts[chapterId] ?? {}),
            [exerciseId]: tag,
          },
        },
      },
    })),

  untagExercise: (chapterId, exerciseId) =>
    set((s) => ({
      calibration: {
        ...s.calibration,
        verdicts: {
          ...s.calibration.verdicts,
          [chapterId]: {
            ...(s.calibration.verdicts[chapterId] ?? {}),
            [exerciseId]: null,
          },
        },
      },
    })),

  setExerciseNote: (exerciseId, text) =>
    set((s) => ({
      calibration: {
        ...s.calibration,
        notes: {
          ...s.calibration.notes,
          [exerciseId]: {
            text,
            clicked: s.calibration.notes[exerciseId]?.clicked ?? false,
          },
        },
      },
    })),

  toggleExerciseClicked: (exerciseId) => {
    let next = false;
    set((s) => {
      const prev = s.calibration.notes[exerciseId];
      next = !(prev?.clicked ?? false);
      return {
        calibration: {
          ...s.calibration,
          notes: {
            ...s.calibration.notes,
            [exerciseId]: { text: prev?.text ?? '', clicked: next },
          },
        },
      };
    });
    return next;
  },

  startSession: (chapterId, timeboxMinutes) =>
    set((s) => ({
      calibration: {
        ...s.calibration,
        sessionState: {
          chapterId,
          currentExerciseIdx: 0,
          timerRemainingMs: timeboxMinutes * 60_000,
          paused: false,
          startedAt: new Date().toISOString(),
        },
      },
    })),

  updateSession: (patch) =>
    set((s) => {
      if (!s.calibration.sessionState) return s;
      return {
        calibration: {
          ...s.calibration,
          sessionState: { ...s.calibration.sessionState, ...patch },
        },
      };
    }),

  closeSession: () =>
    set((s) => ({
      calibration: {
        ...s.calibration,
        sessionState: undefined,
        closedSessionCount: s.calibration.closedSessionCount + 1,
      },
    })),

  recordBinaryOutcome: (step, outcome) =>
    set((s) => ({
      calibration: {
        ...s.calibration,
        binaryOutcomes: {
          ...s.calibration.binaryOutcomes,
          [step]:
            step === 'step-3'
              ? {
                  reproduced: outcome.pass,
                  evidence: outcome.evidence,
                  at: new Date().toISOString(),
                }
              : {
                  solved: outcome.pass,
                  evidence: outcome.evidence,
                  at: new Date().toISOString(),
                },
        },
      },
    })),

  setReport: (report) =>
    set((s) => ({
      calibration: { ...s.calibration, report },
    })),

  sealReport: ({ paragraph, commit, postUrl }) =>
    set((s) => {
      if (!s.calibration.report) return s;
      return {
        calibration: {
          ...s.calibration,
          report: {
            ...s.calibration.report,
            sealed: {
              at: new Date().toISOString(),
              paragraph: paragraph.trim(),
              commit: commit.trim(),
              ...(postUrl?.trim() ? { postUrl: postUrl.trim() } : {}),
            },
          },
        },
      };
    }),

  deferInterleave: () =>
    set((s) => ({
      calibration: {
        ...s.calibration,
        interleaveDeferrals: s.calibration.interleaveDeferrals + 1,
      },
    })),

  clearInterleaveDeferrals: () =>
    set((s) => ({
      calibration: { ...s.calibration, interleaveDeferrals: 0 },
    })),
});
