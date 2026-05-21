import type { StateCreator } from 'zustand';
import type { SettingsState } from '../../types';

/**
 * Settings slice — shell-level UI state persisted to `qmp:v1`.
 * `scanlinesEnabled` drives the ScanLineOverlay; `reducedMotion` is the
 * in-app override layered on top of the OS `prefers-reduced-motion` query.
 */
export interface SettingsSlice {
  settings: SettingsState;
  /** Flip the scan-line FX overlay on/off. */
  toggleScanlines: () => void;
  /** Flip the in-app reduced-motion override. */
  toggleReducedMotion: () => void;
  /** Set the scan-line FX overlay to an explicit value. */
  setScanlines: (enabled: boolean) => void;
}

export const createSettingsSlice: StateCreator<SettingsSlice> = (set) => ({
  settings: {
    scanlinesEnabled: true,
    reducedMotion: false,
  },
  toggleScanlines: () =>
    set((s) => ({
      settings: { ...s.settings, scanlinesEnabled: !s.settings.scanlinesEnabled },
    })),
  toggleReducedMotion: () =>
    set((s) => ({
      settings: { ...s.settings, reducedMotion: !s.settings.reducedMotion },
    })),
  setScanlines: (enabled) =>
    set((s) => ({ settings: { ...s.settings, scanlinesEnabled: enabled } })),
});
