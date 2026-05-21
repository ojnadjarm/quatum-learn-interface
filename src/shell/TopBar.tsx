import { useEffect, useState } from 'react';
import { GlitchText } from '../components/hud/GlitchText';
import { useStore } from '../store/rootStore';

/** Pad a number to two digits. */
const pad = (n: number) => String(n).padStart(2, '0');

/** Live 24h wall clock — `HH:MM:SS`. Ticks every second (allowed: it is a
 * time readout, not decorative motion). */
function useWallClock(): string {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

export interface TopBarProps {
  /** Current stage label, e.g. `SETUP`, `CALIBRATION`. */
  stageLabel: string;
  /** Optional within-stage step text, e.g. `STEP 02/04`. */
  stageStep?: string;
  /** Glitch trigger — pass the route path so the brand glitches on nav. */
  glitchKey: string;
}

/**
 * Persistent TopBar — spans the full shell width.
 *
 * `T <clock> · OPERATOR: O.N. · STAGE chip · session timer`. Lives in the
 * stable shell frame: it never unmounts on route change. The brand glitches
 * once per navigation via `glitchKey`.
 */
export function TopBar({ stageLabel, stageStep, glitchKey }: TopBarProps) {
  const clock = useWallClock();
  const sessionState = useStore((s) => s.calibration.sessionState);

  return (
    <header className="relative z-[5] grid h-14 grid-cols-[1fr_auto_1fr] items-center bg-void-1 px-6 shadow-[inset_0_-1px_0_#3A3A4E,0_0_24px_rgba(252,238,10,0.04)]">
      <GlitchText
        glitchKey={glitchKey}
        className="font-display text-base font-black uppercase tracking-hud text-ink-100 [text-shadow:0_0_14px_rgba(252,238,10,0.25)]"
      >
        {'QUANTUM // MATH-PREP'}
      </GlitchText>

      <div className="flex items-center justify-self-center gap-[18px]">
        <span
          style={{
            clipPath:
              'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)',
          }}
          aria-label={`Current stage: ${stageLabel}${stageStep ? ` ${stageStep}` : ''}`}
          className="inline-flex items-center gap-2 bg-[rgba(252,238,10,0.06)] px-3 py-[5px] font-mono text-[11px] font-medium uppercase tracking-hud-wide text-neon-yellow-500 shadow-[inset_0_0_0_1px_#FCEE0A,0_0_8px_rgba(252,238,10,0.30)]"
        >
          <span
            aria-hidden="true"
            className="h-[6px] w-[6px] bg-neon-yellow-500 shadow-[0_0_8px_#FCEE0A]"
          />
          STAGE: {stageLabel}
          {stageStep ? (
            <span className="text-ink-300">&middot; {stageStep}</span>
          ) : null}
        </span>
        {sessionState ? (
          <span
            aria-label="Session timer"
            className="font-mono text-[13px] font-medium tracking-[0.04em] text-neon-cyan-500 [text-shadow:0_0_8px_rgba(5,217,232,0.30)]"
          >
            <span className="mr-[6px] text-[10px] tracking-hud-wide text-ink-500">
              T-MINUS
            </span>
            {Math.floor(sessionState.timerRemainingMs / 60000)
              .toString()
              .padStart(2, '0')}
            :
            {Math.floor((sessionState.timerRemainingMs % 60000) / 1000)
              .toString()
              .padStart(2, '0')}
          </span>
        ) : null}
      </div>

      <div className="flex items-center justify-self-end gap-[18px]">
        <span className="font-mono text-[11px] uppercase tracking-hud-wide text-ink-300">
          <span className="mr-[6px] text-ink-500">OPERATOR:</span>O.N.
        </span>
        <span className="font-mono text-sm font-medium tracking-[0.04em] text-ink-100 [text-shadow:0_0_6px_rgba(245,245,250,0.18)]">
          {clock}
        </span>
      </div>
    </header>
  );
}
