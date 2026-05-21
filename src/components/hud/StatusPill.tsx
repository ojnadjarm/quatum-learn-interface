import type { ReactNode } from 'react';

/**
 * Status pill variant.
 * - `logged` magenta · `open` cyan · `locked` gray-dim · `active` yellow+pulse
 * Mirrors `.status-pill--*` from `shared.css`.
 */
export type StatusPillVariant = 'logged' | 'open' | 'locked' | 'active';

const VARIANT: Record<StatusPillVariant, string> = {
  logged:
    'text-neon-magenta-500 shadow-[inset_0_0_0_1px_#FF2A6D,0_0_8px_rgba(255,42,109,0.30)]',
  open: 'text-neon-cyan-500 shadow-[inset_0_0_0_1px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)]',
  locked: 'text-ink-700 shadow-[inset_0_0_0_1px_#3A3A4E]',
  active:
    'text-neon-yellow-500 shadow-[inset_0_0_0_1px_#FCEE0A,0_0_8px_rgba(252,238,10,0.30)] neon-pulse',
};

/** 4px corner cut matching `.status-pill` in `shared.css`. */
const CLIP =
  'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)';

export interface StatusPillProps {
  children: ReactNode;
  /** Pill state. Default `open`. */
  variant?: StatusPillVariant;
  className?: string;
}

/**
 * Status pill — small uppercase chip with a leading square swatch.
 *
 * `active` carries the looping neon-pulse (suppressed under reduced motion via
 * CSS) — use it sparingly given the one-pulse-per-screen rule.
 */
export function StatusPill({
  children,
  variant = 'open',
  className = '',
}: StatusPillProps) {
  return (
    <span
      style={{ clipPath: CLIP }}
      className={[
        'inline-flex items-center gap-[6px] bg-void-3 px-[10px] py-[3px]',
        'font-mono text-[10px] font-medium uppercase leading-[14px] tracking-hud-wide',
        VARIANT[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span aria-hidden="true" className="h-[6px] w-[6px] bg-current" />
      {children}
    </span>
  );
}
