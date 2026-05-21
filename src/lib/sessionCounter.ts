/**
 * Interleaved-review trigger logic. On every 6th closed Calibration session
 * the Dashboard Hero swaps to an Interleaved Review card. Implemented Phase D.
 */
export const INTERLEAVE_EVERY = 6;

export function isInterleaveDue(closedSessionCount: number): boolean {
  return closedSessionCount > 0 && closedSessionCount % INTERLEAVE_EVERY === 0;
}
