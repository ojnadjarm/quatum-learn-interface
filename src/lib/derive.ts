/**
 * Pure derivations — NOT persisted. Recomputed from store state on render.
 * Calibration report categorization, setup progress, current stage.
 */
import { calibrationChapters } from '../data/calibrationProtocol';
import { setupTasks } from '../data/setupTasks';
import type { CalibrationState, RootState, SetupState } from '../types';

/** Per-chapter calibration outcome row in a generated report. */
export interface ReportChapter {
  id: string;
  /** Chapter number, e.g. `5`, for table display. */
  number: string;
  status: 'solid' | 'rusted' | 'gap';
  /** Clean tags as a percentage of tagged exercises (0-100, integer). */
  cleanPct: number;
  treatment: 'light' | 'full' | 'deep';
  /** Tagged-exercise tallies. */
  tally: { clean: number; hold: number; fail: number; total: number };
}

/** A generated calibration report — the shape stored at `calibration.report`. */
export interface CalibrationReport {
  generatedAt: string;
  chapters: ReportChapter[];
  verdict: 'strong' | 'mixed' | 'weak';
  /** Whole-protocol tally summed across every chapter. */
  tally: { clean: number; hold: number; fail: number; total: number };
  sealed?: NonNullable<CalibrationState['report']>['sealed'];
}

/** SOLID ≥75% clean · RUSTED 40-74% · GAP <40%. */
function categorize(cleanPct: number): ReportChapter['status'] {
  if (cleanPct >= 75) return 'solid';
  if (cleanPct >= 40) return 'rusted';
  return 'gap';
}

/** SOLID→light pass · RUSTED→full pass · GAP→deep pass (source plan table). */
const TREATMENT: Record<ReportChapter['status'], ReportChapter['treatment']> = {
  solid: 'light',
  rusted: 'full',
  gap: 'deep',
};

/**
 * Categorize tagged calibration exercises into per-chapter treatment buckets +
 * an overall verdict. Returns `null` until at least one exercise is tagged.
 *
 * Verdict: `strong` when no GAP chapter and a majority SOLID; `weak` when any
 * GAP chapter exists; `mixed` otherwise. Only chapters with at least one tag
 * are included (an untouched chapter cannot be categorized).
 */
export function deriveReport(
  verdicts: CalibrationState['verdicts'],
): CalibrationReport | null {
  const chapters: ReportChapter[] = [];
  let totClean = 0;
  let totHold = 0;
  let totFail = 0;

  for (const ch of calibrationChapters) {
    const chVerdicts = verdicts[ch.id] ?? {};
    let clean = 0;
    let hold = 0;
    let fail = 0;
    for (const ex of ch.exercises) {
      const v = chVerdicts[ex.id];
      if (v === 'clean') clean += 1;
      else if (v === 'hold') hold += 1;
      else if (v === 'fail') fail += 1;
    }
    const total = clean + hold + fail;
    if (total === 0) continue;
    const cleanPct = Math.round((clean / total) * 100);
    const status = categorize(cleanPct);
    chapters.push({
      id: ch.id,
      number: ch.number,
      status,
      cleanPct,
      treatment: TREATMENT[status],
      tally: { clean, hold, fail, total },
    });
    totClean += clean;
    totHold += hold;
    totFail += fail;
  }

  if (chapters.length === 0) return null;

  const gapCount = chapters.filter((c) => c.status === 'gap').length;
  const solidCount = chapters.filter((c) => c.status === 'solid').length;
  const verdict: CalibrationReport['verdict'] =
    gapCount > 0 ? 'weak' : solidCount > chapters.length / 2 ? 'strong' : 'mixed';

  return {
    generatedAt: new Date().toISOString(),
    chapters,
    verdict,
    tally: {
      clean: totClean,
      hold: totHold,
      fail: totFail,
      total: totClean + totHold + totFail,
    },
  };
}

/** Setup progress — a task counts as done whether LOGGED or DEFERRED. */
export interface SetupProgress {
  /** Number of tasks LOGGED or DEFERRED. */
  done: number;
  total: number;
  /** True once every task is LOGGED or DEFERRED. */
  allDone: boolean;
}

export function deriveSetupProgress(setup: SetupState): SetupProgress {
  const total = setupTasks.length;
  const done = setupTasks.reduce((n, t) => (setup.tasks[t.id] ? n + 1 : n), 0);
  return { done, total, allDone: done === total };
}

/** Calibration progress — tagged exercises across all chapters. */
export interface CalibrationProgress {
  /** Number of exercises tagged (clean / hold / fail). */
  tagged: number;
  total: number;
  /** Chapters with every exercise tagged. */
  chaptersComplete: number;
  totalChapters: number;
}

export function deriveCalibrationProgress(
  calibration: CalibrationState,
): CalibrationProgress {
  let tagged = 0;
  let total = 0;
  let chaptersComplete = 0;
  for (const ch of calibrationChapters) {
    const verdicts = calibration.verdicts[ch.id] ?? {};
    let chTagged = 0;
    for (const ex of ch.exercises) {
      total += 1;
      if (verdicts[ex.id]) {
        tagged += 1;
        chTagged += 1;
      }
    }
    if (chTagged === ch.exercises.length) chaptersComplete += 1;
  }
  return {
    tagged,
    total,
    chaptersComplete,
    totalChapters: calibrationChapters.length,
  };
}

/** The stage the operator is currently on. */
export type Stage = 'setup' | 'calibration' | 'phase-1';

/**
 * Current stage from persisted state.
 *
 * MVP gating: Setup must be sealed before Calibration; Calibration must be
 * sealed before Phase 1. Phase B uses this for the TopBar stage chip and the
 * LeftRail active marker.
 */
export function deriveStage(state: Pick<RootState, 'setup' | 'calibration'>): Stage {
  if (!state.setup.sealed) return 'setup';
  if (!state.calibration.report?.sealed) return 'calibration';
  return 'phase-1';
}

/** Human-readable stage label for HUD chrome (uppercase, register-correct). */
export function stageLabel(stage: Stage): string {
  switch (stage) {
    case 'setup':
      return 'SETUP';
    case 'calibration':
      return 'CALIBRATION';
    case 'phase-1':
      return 'PHASE 1';
  }
}
