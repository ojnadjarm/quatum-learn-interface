import { useEffect, useRef, useState } from 'react';

export interface UseTimerOptions {
  /** Starting remaining time in milliseconds. */
  initialMs: number;
  /** Whether the countdown is running. Paused timers hold their value. */
  running: boolean;
  /** Called on each tick (~1s) with the new remaining ms. */
  onTick?: (remainingMs: number) => void;
}

/**
 * Countdown timer — the one permitted looping interval (a time readout, not
 * decorative motion; CLAUDE.md). Ticks once per second while `running`, clamps
 * at zero, and calls `onTick` so the caller can persist the remaining ms.
 *
 * Re-seeds from `initialMs` whenever that prop changes (e.g. session start /
 * resume). `onTick` fires from an effect AFTER the state commit — never inside
 * a `setState` updater — so a caller persisting to a store does not trigger a
 * setState-during-render warning.
 */
export function useTimer({ initialMs, running, onTick }: UseTimerOptions): number {
  const [remaining, setRemaining] = useState(initialMs);
  const onTickRef = useRef(onTick);
  onTickRef.current = onTick;

  // Re-seed when the initial value changes (session start / cold resume).
  useEffect(() => {
    setRemaining(initialMs);
  }, [initialMs]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => Math.max(0, prev - 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  // Fire `onTick` after the commit — keeps store writes out of the render path.
  const lastReported = useRef(remaining);
  useEffect(() => {
    if (lastReported.current !== remaining) {
      lastReported.current = remaining;
      onTickRef.current?.(remaining);
    }
  }, [remaining]);

  return remaining;
}
