/**
 * SEAL-gate validation — commit SHA and URL regex.
 * A SEAL requires a paragraph (>= 40 chars) AND a commit SHA OR a post URL.
 */

const COMMIT_SHA = /^[0-9a-f]{7,40}$/i;
const URL_RE = /^https?:\/\/[^\s]+\.[^\s]+$/i;

export function isCommitSha(value: string): boolean {
  return COMMIT_SHA.test(value.trim());
}

export function isPostUrl(value: string): boolean {
  return URL_RE.test(value.trim());
}

/** Either a commit SHA or a post URL satisfies the SEAL evidence requirement. */
export function isSealEvidence(value: string): boolean {
  return isCommitSha(value) || isPostUrl(value);
}

export const SEAL_MIN_PARAGRAPH = 40;

export function isSealParagraph(value: string): boolean {
  return value.trim().length >= SEAL_MIN_PARAGRAPH;
}

/**
 * Shared SEAL-gate reason string — the specific unmet condition, or `''` when
 * the gate is satisfied. Used by both Setup and Calibration SEAL modals so the
 * gate logic stays identical (CLAUDE.md "Do not weaken SEAL gates").
 */
export function sealGateReason(commit: string, paragraph: string): string {
  const paraLen = paragraph.trim().length;
  const paraOk = paraLen >= SEAL_MIN_PARAGRAPH;
  const commitOk = commit.trim().length > 0;
  if (!commitOk && !paraOk)
    return 'EVIDENCE REQUIRED · PARAGRAPH ≥ 40 CHARS · COMMIT SHA OR URL';
  if (!commitOk) return 'EVIDENCE REQUIRED · COMMIT SHA OR POST URL';
  if (!paraOk)
    return `EVIDENCE REQUIRED · PARAGRAPH ≥ 40 CHARS (${paraLen}/${SEAL_MIN_PARAGRAPH})`;
  if (!isSealEvidence(commit)) return 'EVIDENCE REQUIRED · VALID COMMIT SHA OR URL';
  return '';
}
