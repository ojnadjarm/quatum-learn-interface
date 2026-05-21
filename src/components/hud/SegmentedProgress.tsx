/** Segment fill accent color. */
export type SegmentTone = 'yellow' | 'cyan' | 'magenta';

const FILLED: Record<SegmentTone, string> = {
  yellow: 'bg-neon-yellow-500 shadow-glow-y-soft',
  cyan: 'bg-neon-cyan-500 shadow-glow-c-soft',
  magenta: 'bg-neon-magenta-500 shadow-glow-m-soft',
};

export interface SegmentedProgressProps {
  /** Total number of segments. */
  total: number;
  /** How many leading segments are filled. */
  filled: number;
  /** Fill color. Default `yellow`. */
  tone?: SegmentTone;
  /** Accessible label for the bar (it is `role="img"`). */
  label?: string;
  className?: string;
}

/**
 * Segmented HUD progress bar — a row of 12×4px segments, 2px gap.
 *
 * Filled segments glow in `tone`; empty segments sit at `void-5`. Mirrors
 * `.segmented-bar` from `shared.css`. Static (no looping animation); the
 * transition on `background` covers the cascade fill on update.
 */
export function SegmentedProgress({
  total,
  filled,
  tone = 'yellow',
  label,
  className = '',
}: SegmentedProgressProps) {
  const clamped = Math.max(0, Math.min(filled, total));
  return (
    <div
      role="img"
      aria-label={label ?? `Progress: ${clamped} of ${total}`}
      className={`inline-flex items-center gap-[2px] ${className}`}
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed-length static bar.
          key={i}
          className={`h-1 w-3 transition-[background,box-shadow] duration-[220ms] ease-hud-out ${
            i < clamped ? FILLED[tone] : 'bg-void-5'
          }`}
        />
      ))}
    </div>
  );
}
