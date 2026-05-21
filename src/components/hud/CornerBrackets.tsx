/** HUD bracket accent color. */
export type BracketTone = 'yellow' | 'cyan' | 'magenta';

const TONE: Record<BracketTone, { border: string; glow: string }> = {
  yellow: {
    border: 'border-neon-yellow-500',
    glow: 'drop-shadow-[0_0_8px_rgba(252,238,10,0.30)]',
  },
  cyan: {
    border: 'border-neon-cyan-500',
    glow: 'drop-shadow-[0_0_8px_rgba(5,217,232,0.30)]',
  },
  magenta: {
    border: 'border-neon-magenta-500',
    glow: 'drop-shadow-[0_0_8px_rgba(255,42,109,0.30)]',
  },
};

export interface CornerBracketsProps {
  /** Bracket color. Default `yellow`. */
  tone?: BracketTone;
}

/**
 * Four absolutely-positioned HUD corner brackets.
 *
 * Render INSIDE a `relative`-positioned container (e.g. `<Panel>`). The
 * brackets are `pointer-events-none` and pin to the container's outer edge.
 * 14×14, 2px stroke — verbatim from `shared.css` `.hud-frame` brackets.
 */
export function CornerBrackets({ tone = 'yellow' }: CornerBracketsProps) {
  const { border, glow } = TONE[tone];
  const base = `pointer-events-none absolute z-[2] h-[14px] w-[14px] ${border} ${glow}`;
  return (
    <>
      <span className={`${base} -left-[2px] -top-[2px] border-l-2 border-t-2`} />
      <span className={`${base} -right-[2px] -top-[2px] border-r-2 border-t-2`} />
      <span className={`${base} -bottom-[2px] -left-[2px] border-b-2 border-l-2`} />
      <span className={`${base} -bottom-[2px] -right-[2px] border-b-2 border-r-2`} />
    </>
  );
}
