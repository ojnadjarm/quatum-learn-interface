import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SCHEMA_VERSION, migrate } from './migrations';
import {
  type CalibrationSlice,
  createCalibrationSlice,
} from './slices/calibrationSlice';
import { type IntentionSlice, createIntentionSlice } from './slices/intentionSlice';
import { type LogSlice, createLogSlice } from './slices/logSlice';
import { type MetaSlice, createMetaSlice } from './slices/metaSlice';
import { type SettingsSlice, createSettingsSlice } from './slices/settingsSlice';
import { type SetupSlice, createSetupSlice } from './slices/setupSlice';
import { type ShipQueueSlice, createShipQueueSlice } from './slices/shipQueueSlice';

/**
 * Single Zustand store, single localStorage key `qmp:v1`.
 * Slice pattern per PLAN.md § "Data model". Phases B-E add actions to
 * each slice. `partialize` persists everything in the MVP (<100KB expected).
 */
export type RootStore = SetupSlice &
  CalibrationSlice &
  IntentionSlice &
  ShipQueueSlice &
  LogSlice &
  SettingsSlice &
  MetaSlice;

export const useStore = create<RootStore>()(
  persist(
    (...args) => ({
      ...createSetupSlice(...args),
      ...createCalibrationSlice(...args),
      ...createIntentionSlice(...args),
      ...createShipQueueSlice(...args),
      ...createLogSlice(...args),
      ...createSettingsSlice(...args),
      ...createMetaSlice(...args),
    }),
    {
      name: 'qmp:v1',
      version: SCHEMA_VERSION,
      migrate,
    },
  ),
);
