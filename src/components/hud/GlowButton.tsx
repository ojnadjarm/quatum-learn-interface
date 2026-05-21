import type { ButtonHTMLAttributes, ReactNode } from 'react';

/** Button visual weight. One `primary` per density region (composition rule). */
export type GlowButtonVariant = 'primary' | 'secondary' | 'destructive' | 'ghost';

/** Button size modifier. */
export type GlowButtonSize = 'sm' | 'md' | 'lg';

const VARIANT: Record<GlowButtonVariant, string> = {
  primary:
    'text-ink-900 bg-neon-yellow-500 shadow-glow-y hover:bg-neon-yellow-400 hover:shadow-glow-y-bold',
  secondary:
    'text-neon-cyan-500 bg-transparent shadow-[inset_0_0_0_1.5px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)] hover:bg-[rgba(5,217,232,0.10)] hover:shadow-[inset_0_0_0_1.5px_#3FE8F5,0_0_14px_rgba(5,217,232,0.55)]',
  destructive:
    'text-status-fail-500 bg-transparent shadow-[inset_0_0_0_1.5px_#FF3366,0_0_12px_rgba(255,51,102,0.55)] hover:bg-[rgba(255,51,102,0.10)] hover:shadow-[inset_0_0_0_1.5px_#FF7A99,0_0_18px_rgba(255,51,102,0.75)]',
  ghost:
    'text-ink-300 bg-transparent shadow-[inset_0_0_0_1px_#3A3A4E] hover:text-ink-100 hover:bg-void-3 hover:shadow-[inset_0_0_0_1px_#3A3A4E,0_0_8px_rgba(252,238,10,0.30)]',
};

const SIZE: Record<GlowButtonSize, string> = {
  sm: 'px-[14px] py-[6px] text-[10px]',
  md: 'px-[22px] py-[10px] text-[12px]',
  lg: 'px-[28px] py-[14px] text-[14px]',
};

/** 6px corner cut — buttons use a tighter chamfer than panels. */
const BTN_CLIP =
  'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)';

export interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  /** Visual weight. Default `primary`. */
  variant?: GlowButtonVariant;
  /** Size modifier. Default `md`. */
  size?: GlowButtonSize;
  /**
   * Play the looping neon-pulse. Allowed on ONE element per screen — the
   * primary next-action CTA. Suppressed under reduced motion (via CSS).
   */
  pulse?: boolean;
}

/**
 * Neon HUD button — chamfered, glow-haloed, four variants.
 *
 * Mirrors `.glow-btn` from `shared.css`. The `disabled` state dims +
 * desaturates and kills the glow/pulse. `pulse` is the only looping animation
 * allowed here and must be unique per screen (composition rule § 4.1).
 */
export function GlowButton({
  children,
  variant = 'primary',
  size = 'md',
  pulse = false,
  disabled = false,
  className = '',
  type = 'button',
  ...rest
}: GlowButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      style={{ clipPath: BTN_CLIP }}
      className={[
        'relative inline-flex select-none items-center justify-center gap-2',
        'font-mono font-medium uppercase leading-4 tracking-hud-wide',
        'transition-[background,box-shadow,transform] duration-[220ms] ease-hud-out',
        'active:translate-y-px',
        SIZE[size],
        disabled
          ? 'cursor-not-allowed opacity-45 grayscale-[0.4] !shadow-none'
          : VARIANT[variant],
        pulse && !disabled ? 'neon-pulse' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </button>
  );
}
