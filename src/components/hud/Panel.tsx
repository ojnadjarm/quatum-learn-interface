import { type HTMLAttributes, type ReactNode, forwardRef } from 'react';
import { CornerBrackets } from './CornerBrackets';

/** Chamfer cut depth. */
export type ChamferSize = 'sm' | 'md' | 'lg';

/** Inset-border accent. */
export type PanelTone = 'yellow' | 'cyan' | 'magenta';

const CHAMFER: Record<ChamferSize, string> = {
  sm: 'chamfer-sm',
  md: 'chamfer-md',
  lg: 'chamfer-lg',
};

/** Inset 1px faux-border + matching hover glow per tone. */
const TONE: Record<PanelTone, { rest: string; hover: string }> = {
  yellow: {
    rest: 'shadow-panel-inset',
    hover:
      'hover:shadow-[inset_0_0_0_1px_rgba(252,238,10,0.35),0_0_8px_rgba(252,238,10,0.30)]',
  },
  cyan: {
    rest: 'shadow-panel-inset-cyan',
    hover:
      'hover:shadow-[inset_0_0_0_1px_rgba(5,217,232,0.45),0_0_8px_rgba(5,217,232,0.30)]',
  },
  magenta: {
    rest: 'shadow-panel-inset-magenta',
    hover:
      'hover:shadow-[inset_0_0_0_1px_rgba(255,42,109,0.45),0_0_8px_rgba(255,42,109,0.30)]',
  },
};

export interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Chamfer cut depth. Default `md`. */
  chamfer?: ChamferSize;
  /** Inset-border accent color. Default `yellow`. */
  tone?: PanelTone;
  /** Drop the surface to `void-3` — use for panels nested inside a panel. */
  inset?: boolean;
  /**
   * Render four HUD corner brackets pinned to the panel edge.
   * Bracket color matches `tone` unless `bracketTone` overrides it.
   */
  brackets?: boolean;
  bracketTone?: PanelTone;
  /** Suppress the hover glow (e.g. non-interactive informational panels). */
  noHover?: boolean;
}

/**
 * Chamfered HUD card — the base surface primitive.
 *
 * `void-2` background with an inset faux-border, angular corner cut (never
 * `border-radius`), and an optional set of corner brackets. Mirrors the
 * `.panel` + `.hud-frame` composition from `mockups/design-system.html`.
 */
export const Panel = forwardRef<HTMLDivElement, PanelProps>(function Panel(
  {
    children,
    chamfer = 'md',
    tone = 'yellow',
    inset = false,
    brackets = false,
    bracketTone,
    noHover = false,
    className = '',
    ...rest
  },
  ref,
) {
  const t = TONE[tone];
  return (
    <div
      ref={ref}
      className={[
        'relative px-6 py-5 transition-shadow duration-[220ms] ease-hud-out',
        inset ? 'bg-void-3' : 'bg-void-2',
        CHAMFER[chamfer],
        t.rest,
        noHover ? '' : t.hover,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {brackets ? <CornerBrackets tone={bracketTone ?? tone} /> : null}
      {children}
    </div>
  );
});
