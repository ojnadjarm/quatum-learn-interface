import type { InputHTMLAttributes } from 'react';

export interface TerminalInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Accessible label — required (the cyan `>` is decorative chrome). */
  'aria-label': string;
  className?: string;
}

/** 6px corner cut matching `.terminal-input` in `shared.css`. */
const CLIP =
  'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)';

/**
 * Terminal-style text input — `void-3` field with a cyan `>` prompt prefix.
 *
 * Cyan caret + glow border on focus. Mirrors `.terminal-input` from
 * `shared.css`. Placeholders should start with a leading space so the
 * underscore caret sits where the operator expects.
 */
export function TerminalInput({ className = '', ...rest }: TerminalInputProps) {
  return (
    <label
      style={{ clipPath: CLIP }}
      className="relative flex items-center bg-void-3 py-2 pl-7 pr-3 shadow-[inset_0_0_0_1px_#3A3A4E] transition-shadow duration-[220ms] ease-hud-out focus-within:shadow-[inset_0_0_0_1px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)]"
    >
      <span
        aria-hidden="true"
        className="absolute left-[10px] top-1/2 -translate-y-1/2 font-mono font-medium text-neon-cyan-500 [text-shadow:0_0_8px_rgba(5,217,232,0.30)]"
      >
        {'>'}
      </span>
      <input
        spellCheck={false}
        autoComplete="off"
        className={`w-full border-0 bg-transparent font-mono text-[13px] leading-[18px] text-ink-100 caret-neon-cyan-500 outline-none placeholder:text-ink-700 ${className}`}
        {...rest}
      />
    </label>
  );
}
