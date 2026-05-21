/**
 * Persisted-state migrations. MVP ships at schema version 1.
 * Bump SCHEMA_VERSION and add a step here on any breaking shape change.
 */
export const SCHEMA_VERSION = 1;

export function migrate(persisted: unknown, _version: number): unknown {
  // No migrations needed at version 1. Future versions branch on `_version`.
  return persisted;
}
