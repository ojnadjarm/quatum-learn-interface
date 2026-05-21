/**
 * Persisted user runtime state — the shape stored in localStorage `qmp:v1`.
 * Mirrors PLAN.md § "Data model" > "User runtime state". Store slices in
 * `src/store/slices/` implement these sub-trees. Schema version is 1 at MVP.
 */

export type VerdictTag = 'clean' | 'hold' | 'fail' | null;

/** Per-task progress state. A task is OPEN, LOGGED, or DEFERRED. */
export interface SetupTaskState {
  /** `logged` = evidence captured; `deferred` = skipped-for-now (Task 05 only). */
  status: 'logged' | 'deferred';
  /** Text/URL evidence — present for `logged`, optional for `deferred`. */
  evidence?: string;
  completedAt: string;
}

export interface SetupState {
  /** Only completed tasks have an entry; absence = OPEN. */
  tasks: Record<string, SetupTaskState>;
  sealed?: { at: string; commit: string; postUrl?: string; paragraph: string };
}

export interface CalibrationState {
  verdicts: Record<string, Record<string, VerdictTag>>;
  notes: Record<string, { text: string; clicked: boolean }>;
  sessionState?: {
    chapterId: string;
    currentExerciseIdx: number;
    timerRemainingMs: number;
    paused: boolean;
    startedAt: string;
  };
  /**
   * Closed-session counter — increments each time a session is closed via
   * `closeSession`. Drives the interleaved-review swap (every 6th session).
   */
  closedSessionCount: number;
  /** Number of interleaved-review sessions the operator has deferred. */
  interleaveDeferrals: number;
  binaryOutcomes: {
    'step-3'?: { reproduced: boolean; evidence: string; at: string };
    'step-4'?: { solved: boolean; evidence: string; at: string };
  };
  report?: {
    generatedAt: string;
    chapters: {
      id: string;
      status: 'solid' | 'rusted' | 'gap';
      cleanPct: number;
      treatment: 'light' | 'full' | 'deep';
    }[];
    verdict: 'strong' | 'mixed' | 'weak';
    sealed?: {
      at: string;
      commit: string;
      postUrl?: string;
      paragraph: string;
    };
  };
}

export interface IntentionState {
  current?: { ifClause: string; thenClause: string; updatedAt: string };
  history: Array<{
    ifClause: string;
    thenClause: string;
    setAt: string;
    supersededAt?: string;
  }>;
}

export interface ShipQueueState {
  items: Array<{
    id: string;
    exerciseId: string;
    chapterId: string;
    capturedAt: string;
    shipped?: { at: string; postUrl?: string };
  }>;
}

export interface LogState {
  entries: Array<{
    id: string;
    type: 'sealed' | 'logged' | 'event';
    stage: string;
    date: string;
    summary: string;
    paragraph?: string;
    postUrl?: string;
    commit?: string;
    createdAt: string;
  }>;
}

export interface SettingsState {
  scanlinesEnabled: boolean;
  reducedMotion: boolean;
}

export interface MetaState {
  schemaVersion: number;
  firstOpenedAt: string;
  lastOpenedAt: string;
}

export interface RootState {
  setup: SetupState;
  calibration: CalibrationState;
  intention: IntentionState;
  shipQueue: ShipQueueState;
  log: LogState;
  settings: SettingsState;
  meta: MetaState;
}
