/**
 * Ship Composer templates — one per stage in the MVP (PLAN.md "Open items" #5).
 *
 * Each template is a pre-filled post draft in three shapes: markdown, a
 * tweet-shaped variant, and HTML. `{{TOKEN}}` placeholders are substituted at
 * compose time with exercise / chapter / verdict context. Static and typed —
 * never parsed from markdown at runtime (CLAUDE.md).
 */

export interface ShipTemplate {
  stage: 'setup' | 'calibration';
  markdown: string;
  tweet: string;
  html: string;
}

/** Replace every `{{TOKEN}}` occurrence in `body` from `tokens`. */
export function fillTemplate(body: string, tokens: Record<string, string>): string {
  return body.replace(
    /\{\{(\w+)\}\}/g,
    (_m, key: string) => tokens[key] ?? `{{${key}}}`,
  );
}

export const shipTemplates: readonly ShipTemplate[] = [
  {
    stage: 'setup',
    markdown: [
      '## QUANTUM-MATH-PREP // SETUP SEALED',
      '',
      'Admin bootstrap done. 210-hour linear-algebra to quantum plan is live.',
      'Public repo up, study window on the calendar, intention pre-committed.',
      '',
      'Next: Calibration — a brutal honest map of recognition vs. mastery.',
      '',
      'Receipt: [paste url after posting]',
    ].join('\n'),
    tweet:
      'Sealed Setup on my 210-hr LA->quantum prep. Repo public, window blocked, intention locked. Calibration next.',
    html: '<p><strong>QUANTUM-MATH-PREP // SETUP SEALED</strong> — admin bootstrap done, 210-hour plan live. Calibration next.</p>',
  },
  {
    stage: 'calibration',
    markdown: [
      '## QUANTUM-MATH-PREP // CALIBRATION SEALED',
      '',
      'Calibration done — exercise {{exercise}}, {{chapter}}.',
      'Verdict: **{{verdict}}**. Phase 1 treatment plan locked in.',
      '',
      'This one clicked. Shipping it before I close the tab.',
      '',
      'Report: [paste url after posting]',
    ].join('\n'),
    tweet:
      'Calibration sealed on my LA->quantum prep. Verdict: {{verdict}}. Worked {{exercise}} ({{chapter}}) and it clicked. Phase 1 plan locked.',
    html: '<p><strong>QUANTUM-MATH-PREP // CALIBRATION SEALED</strong> — verdict {{verdict}}. Exercise {{exercise}} ({{chapter}}) clicked. Phase 1 plan locked.</p>',
  },
];

/** Look up the template for a stage. */
export function shipTemplateFor(stage: ShipTemplate['stage']): ShipTemplate {
  const t = shipTemplates.find((s) => s.stage === stage);
  if (!t) throw new Error(`No ship template for stage ${stage}`);
  return t;
}
