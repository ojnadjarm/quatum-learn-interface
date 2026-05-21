/** ID generation. */

/** Short collision-resistant id for log entries, ship-queue items, etc. */
export function makeId(prefix = 'id'): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}
