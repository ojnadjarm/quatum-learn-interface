import type { ReactNode } from 'react';

export interface HudHeaderProps {
  /** Heading text — rendered uppercase Orbitron. */
  children: ReactNode;
  /** Optional leading numeral tag, e.g. `03` (boxed, yellow). */
  num?: string;
  /** Optional trailing meta text, right-aligned and dimmed. */
  meta?: ReactNode;
  className?: string;
}

/**
 * HUD section header — `[num]  HEADING ───────────  meta`.
 *
 * Orbitron heading with an optional boxed numeral and a gradient rule that
 * fills the remaining width. Mirrors `.section-head` from the design-system
 * mockup. Headings only; body text stays JetBrains Mono.
 */
export function HudHeader({ children, num, meta, className = '' }: HudHeaderProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {num ? (
        <span
          style={{
            clipPath:
              'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)',
          }}
          className="px-[10px] py-1 font-display text-sm font-black tracking-[0.16em] text-neon-yellow-500 shadow-[inset_0_0_0_1px_#FCEE0A,0_0_8px_rgba(252,238,10,0.30)]"
        >
          {num}
        </span>
      ) : null}
      <h2 className="font-display text-xl font-bold uppercase leading-[26px] tracking-hud text-ink-100">
        {children}
      </h2>
      <span className="h-px flex-1 bg-gradient-to-r from-void-5 to-transparent" />
      {meta ? (
        <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-500">
          {meta}
        </span>
      ) : null}
    </div>
  );
}
