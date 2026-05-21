/**
 * Hand-authored Setup content — 5 admin tasks transcribed from PLAN.md
 * § "Setup view" and the source plan's "Setup — not study" table. Static and
 * typed; never parsed from markdown at runtime (CLAUDE.md "What NOT to do").
 *
 * Task 05 (QOSF) carries `deferrable: true` — its `[ SKIP FOR NOW ]` path
 * flips the task to DEFERRED, which counts toward the 5/5 SEAL gate as
 * completed-via-deferral (Round 0.4 fix, STATUS.md).
 */

export interface SetupTask {
  id: string;
  /** Display index, e.g. `01`. */
  index: string;
  title: string;
  /** One-line elaboration shown under the title. */
  detail: string;
  /** The done-when criterion (rendered after `DONE WHEN:`). */
  doneWhen: string;
  /** Placeholder for the evidence-capture terminal input. */
  evidencePlaceholder: string;
  /** Optional static status note (Task 05 — QOSF window). */
  statusNote?: string;
  /** Whether the task exposes the `[ SKIP FOR NOW ]` deferral path. */
  deferrable?: boolean;
  order: number;
}

export const setupTasks: readonly SetupTask[] = [
  {
    id: 'task-01',
    index: '01',
    title: 'EMAIL MASTER.QUANTUM.BCN@UB.EDU',
    detail: 'PREP READING + ADMISSION TIMELINE',
    doneWhen: 'SENT.',
    evidencePlaceholder: ' Sent timestamp, link to draft, or one-line confirm...',
    order: 1,
  },
  {
    id: 'task-02',
    index: '02',
    title: 'PUBLIC REPO: QUANTUM-MATH-PREP',
    detail: 'README: CURRICULUM + MILESTONES + PRIOR-KNOWLEDGE INVENTORY',
    doneWhen: 'PUBLIC, PINNED TO PROFILE.',
    evidencePlaceholder: ' Repo URL...',
    order: 2,
  },
  {
    id: 'task-03',
    index: '03',
    title: 'PUBLIC ANNOUNCEMENT POST',
    detail: 'ONE PLATFORM YOU ALREADY USE',
    doneWhen: 'POSTED.',
    evidencePlaceholder: ' Post URL...',
    order: 3,
  },
  {
    id: 'task-04',
    index: '04',
    title: 'CALENDAR BLOCKS (RECURRING, MATCH REAL RHYTHM)',
    detail: 'STUDY WINDOW + REVIEW SLOT + FALLBACK NIGHT WINDOW',
    doneWhen: 'ON YOUR ACTUAL CALENDAR.',
    evidencePlaceholder: ' Calendar link, screenshot URL, or one-line description...',
    order: 4,
  },
  {
    id: 'task-05',
    index: '05',
    title: 'QOSF MENTORSHIP PROGRAM',
    detail: 'APPLY OR PRE-REGISTER WHEN APPLICATIONS OPEN',
    doneWhen: 'APPLICATION NOTED · OR DEFERRED.',
    evidencePlaceholder: ' Note when next window opens, or paste a tracking link...',
    statusNote: 'STATUS: APPLICATIONS CLOSED · NEXT WINDOW NOT ANNOUNCED',
    deferrable: true,
    order: 5,
  },
];
