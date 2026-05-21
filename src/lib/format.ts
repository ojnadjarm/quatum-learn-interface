/** Formatting helpers — hacker-OS register, mono numerals. */

/** Milliseconds -> `MM:SS` (tabular). */
export function formatTimer(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** `03/05` style fraction. */
export function formatFraction(done: number, total: number): string {
  return `${String(done).padStart(2, '0')}/${String(total).padStart(2, '0')}`;
}
