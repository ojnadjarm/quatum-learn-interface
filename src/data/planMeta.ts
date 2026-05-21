/**
 * Hand-authored plan meta — The Contract + Two Engines reframe.
 * Content transcribed from `mockups/dashboard.html` RightRail and PLAN.md.
 * Never parsed from the markdown plan at runtime (CLAUDE.md rule).
 */

export interface Engine {
  /** Short uppercase label, e.g. `E1 // COMPLETION`. */
  label: string;
  /** One-line description. */
  body: string;
}

export interface PlanMeta {
  totalHours: number;
  /** The Contract — 4 bullets shown in the RightRail. */
  contract: readonly string[];
  /** The Two Engines reframe. */
  engines: readonly Engine[];
  /** Closing line under the engines block. */
  enginesFooter: string;
  whyThisMatters: readonly string[];
  dailyWindow: { startHHmm: string; durationMinutes: number };
}

export const planMeta: PlanMeta = {
  totalHours: 210,
  contract: [
    'Ship deliverables, not understanding',
    'The click is the green light, not the finish',
    '~210 hrs focused, sustained',
    'One project at a time',
  ],
  engines: [
    { label: 'E1 // COMPLETION', body: 'Courses, books. Low yield.' },
    {
      label: 'E2 // RABBIT HOLE',
      body: 'Self-generated. High yield. The real one.',
    },
  ],
  enginesFooter: 'Every stage needs a hook.',
  whyThisMatters: [],
  dailyWindow: { startHHmm: '06:30', durationMinutes: 90 },
};
