import type { StateCreator } from 'zustand';
import type { MetaState } from '../../types';
import { SCHEMA_VERSION } from '../migrations';

/** Meta slice — schema version + open timestamps. */
export interface MetaSlice {
  meta: MetaState;
}

export const createMetaSlice: StateCreator<MetaSlice> = () => {
  const now = new Date().toISOString();
  return {
    meta: {
      schemaVersion: SCHEMA_VERSION,
      firstOpenedAt: now,
      lastOpenedAt: now,
    },
  };
};
