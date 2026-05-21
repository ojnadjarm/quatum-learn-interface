import { formatTimer } from '../../lib/format';

export interface SessionTimerProps {
  /** Remaining time in milliseconds. */
  remainingMs: number;
  /** The full timebox in milliseconds (e.g. 90 min). */
  timeboxMs: number;
  /** Whether the countdown is paused. */
  paused: boolean;
}

/**
 * In-session timer readout — `MM:SS / MM:SS`.
 *
 * The countdown itself runs in `useTimer` inside `CalibrationSession`; this is
 * the display surface. Goes magenta in the final five minutes (`is-low`).
 * Tabular mono numerals. The shell TopBar carries the same value via
 * `sessionState.timerRemainingMs`.
 */
export function SessionTimer({ remainingMs, timeboxMs, paused }: SessionTimerProps) {
  const low = remainingMs <= 5 * 60_000;
  return (
    <span
      role="timer"
      aria-live="off"
      aria-label={`Session timer: ${formatTimer(remainingMs)} remaining`}
      style={{
        clipPath:
          'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
      }}
      className={`inline-flex items-baseline gap-2 bg-void-2 px-[18px] py-[6px] ${
        low
          ? 'shadow-[inset_0_0_0_1px_#FF2A6D,0_0_8px_rgba(255,42,109,0.30)]'
          : 'shadow-[inset_0_0_0_1px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)]'
      }`}
    >
      <span
        className={`font-mono text-[22px] font-medium leading-[26px] tracking-[0.04em] [font-variant-numeric:tabular-nums_slashed-zero] ${
          low ? 'text-neon-magenta-400' : 'text-neon-cyan-300'
        }`}
      >
        {formatTimer(remainingMs)}
      </span>
      <span className="font-mono text-xs tracking-[0.04em] text-ink-500">
        / {formatTimer(timeboxMs)}
      </span>
      {paused ? (
        <span className="font-mono text-[10px] uppercase tracking-hud-wide text-neon-yellow-500">
          · PAUSED
        </span>
      ) : null}
    </span>
  );
}
