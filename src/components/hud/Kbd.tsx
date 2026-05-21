import type { ReactNode } from 'react';

/** Keyboard chip accent. */
export type KbdTone = 'default' | 'cyan' | 'yellow' | 'magenta';

const TONE: Record<KbdTone, string> = {
  default: 'text-ink-100 shadow-[inset_0_0_0_1px_#3A3A4E]',
  cyan: 'text-neon-cyan-500 shadow-[inset_0_0_0_1px_#05D9E8]',
  yellow: 'text-neon-yellow-500 shadow-[inset_0_0_0_1px_#FCEE0A]',
  magenta: 'text-neon-magenta-500 shadow-[inset_0_0_0_1px_#FF2A6D]',
};

export interface KbdProps {
  /** Key label, e.g. `1`, `Esc`, `Enter`. */
  children: ReactNode;
  /** Accent color. Default `default`. */
  tone?: KbdTone;
  className?: string;
}

/**
 * Keyboard chip — small boxed key glyph for shortcut hints.
 * Mirrors `.kbd` from `shared.css`. Used by the calibration session
 * keyboard-hint row (Phase D).
 */
export function Kbd({ children, tone = 'default', className = '' }: KbdProps) {
  return (
    <kbd
      className={[
        'inline-flex h-[22px] min-w-[22px] items-center justify-center bg-void-3 px-[6px]',
        'font-mono text-[11px] font-medium not-italic leading-[14px]',
        TONE[tone],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </kbd>
  );
}
