import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CleanGlyph } from './CleanGlyph';
import { FailGlyph } from './FailGlyph';
import { HoldGlyph } from './HoldGlyph';

/** The three calibration verdict states. Color + shape + label triple-coded. */
export type GlyphStatus = 'clean' | 'hold' | 'fail';

/** Glyph render size — viewBox stays 24×24, the wrapper scales. */
export type GlyphSize = 'sm' | 'md' | 'lg' | 'xl';

const SIZE_PX: Record<GlyphSize, number> = { sm: 16, md: 24, lg: 48, xl: 96 };

/** Per-status color class + canonical aria-label (says what it MEANS). */
const STATUS_META: Record<
  GlyphStatus,
  { colorClass: string; label: string; Glyph: () => JSX.Element }
> = {
  clean: {
    colorClass: 'text-status-clean-500',
    label: 'Cleared',
    Glyph: CleanGlyph,
  },
  hold: {
    colorClass: 'text-status-hold-500',
    label: 'Hold — needs review',
    Glyph: HoldGlyph,
  },
  fail: {
    colorClass: 'text-status-fail-500',
    label: 'Failed — needs work',
    Glyph: FailGlyph,
  },
};

const GLOW_CLASS: Record<GlyphStatus, string> = {
  clean: 'drop-shadow-[0_0_4px_rgba(0,255,136,0.55)]',
  hold: 'drop-shadow-[0_0_4px_rgba(252,238,10,0.55)]',
  fail: 'drop-shadow-[0_0_4px_rgba(255,51,102,0.55)]',
};

export interface StatusGlyphProps {
  /** Which verdict the glyph represents. */
  status: GlyphStatus;
  /** Render size; viewBox is unchanged, CSS scales the box. Default `md`. */
  size?: GlyphSize;
  /**
   * When provided and it changes, the glyph plays the 280ms `glitch` keyframe
   * once (or, with reduced motion, a 120ms opacity fade). Pass a counter or
   * timestamp that increments on the tagging event.
   */
  glitchKey?: string | number;
  /** Optional override of the canonical aria-label. */
  label?: string;
  className?: string;
}

/**
 * CLEAN / HOLD / FAIL status glyph — hex frame + interior symbol.
 *
 * Triple-coded per PLAN.md: shape (chevron/bars/X) + color + label survive
 * grayscale and colorblind viewing. `glitchKey` fires the glitch-in animation
 * on state-change only (never hover, never idle — composition rule § 4.3).
 */
export function StatusGlyph({
  status,
  size = 'md',
  glitchKey,
  label,
  className = '',
}: StatusGlyphProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const firstRender = useRef(true);
  const { colorClass, label: defaultLabel, Glyph } = STATUS_META[status];
  const px = SIZE_PX[size];

  // Re-trigger the glitch animation whenever `glitchKey` changes (not on mount).
  useEffect(() => {
    if (glitchKey === undefined) return;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const el = ref.current;
    if (!el || reducedMotion) return;
    el.classList.remove('glitch-once');
    // Force reflow so the animation restarts.
    void el.offsetWidth;
    el.classList.add('glitch-once');
    const handler = () => el.classList.remove('glitch-once');
    el.addEventListener('animationend', handler, { once: true });
    return () => el.removeEventListener('animationend', handler);
  }, [glitchKey, reducedMotion]);

  return (
    <span
      ref={ref}
      role="img"
      aria-label={label ?? defaultLabel}
      style={{ width: px, height: px }}
      className={`inline-block align-middle ${colorClass} ${GLOW_CLASS[status]} ${className}`}
    >
      <Glyph />
    </span>
  );
}
