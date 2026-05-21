import { useShallow } from 'zustand/react/shallow';
import { deriveCalibrationProgress } from '../../lib/derive';
import { useStore } from '../../store/rootStore';

/**
 * Calibration-section store bindings — verdicts, notes, session, report, and
 * the full action set. Mirrors `useSetupActions` (Phase C). Components read
 * this instead of pulling from the store directly.
 */
export function useCalibrationActions() {
  const calibration = useStore((s) => s.calibration);
  const actions = useStore(
    useShallow((s) => ({
      tagExercise: s.tagExercise,
      untagExercise: s.untagExercise,
      setExerciseNote: s.setExerciseNote,
      toggleExerciseClicked: s.toggleExerciseClicked,
      startSession: s.startSession,
      updateSession: s.updateSession,
      closeSession: s.closeSession,
      recordBinaryOutcome: s.recordBinaryOutcome,
      setReport: s.setReport,
      sealReport: s.sealReport,
      deferInterleave: s.deferInterleave,
      clearInterleaveDeferrals: s.clearInterleaveDeferrals,
      enqueueShip: s.enqueueShip,
      dequeueShip: s.dequeueShip,
      appendLogEntry: s.appendLogEntry,
    })),
  );

  const progress = deriveCalibrationProgress(calibration);

  return { calibration, progress, ...actions };
}
