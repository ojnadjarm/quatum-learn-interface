import { useShallow } from 'zustand/react/shallow';
import { deriveSetupProgress } from '../../lib/derive';
import { useStore } from '../../store/rootStore';

/**
 * Setup-section store bindings — task state, progress, and the action set
 * (log / defer / reopen / seal + the log auto-write). Components read this
 * instead of pulling from the store directly.
 */
export function useSetupActions() {
  const tasks = useStore((s) => s.setup.tasks);
  const sealed = useStore((s) => s.setup.sealed);
  const actions = useStore(
    useShallow((s) => ({
      logSetupTask: s.logSetupTask,
      deferSetupTask: s.deferSetupTask,
      reopenSetupTask: s.reopenSetupTask,
      sealSetup: s.sealSetup,
      appendLogEntry: s.appendLogEntry,
    })),
  );

  const progress = deriveSetupProgress({ tasks, sealed });

  return { tasks, sealed, progress, ...actions };
}
