import { type ReactNode, useId } from 'react';

export interface TabItem {
  /** Stable key. */
  id: string;
  /** Visible label — rendered uppercase in HUD chrome. */
  label: string;
}

export interface TabsProps {
  items: readonly TabItem[];
  /** Currently-selected tab id. */
  value: string;
  onChange: (id: string) => void;
  /** Accent tone for the active marker. Default `cyan`. */
  tone?: 'cyan' | 'magenta' | 'yellow';
  /** Right-aligned chrome (e.g. a status caption). */
  rightSlot?: ReactNode;
}

const TONE = {
  cyan: 'text-neon-cyan-500 shadow-[inset_0_-2px_0_0_#05D9E8]',
  magenta: 'text-neon-magenta-500 shadow-[inset_0_-2px_0_0_#FF2A6D]',
  yellow: 'text-neon-yellow-500 shadow-[inset_0_-2px_0_0_#FCEE0A]',
} as const;

/**
 * Terminal-style tab switcher — segmented `[ LABEL ]` chips with an inset neon
 * underline on the active tab. Used by `ExerciseCard` to flip between the
 * EXERCISE prompt and the CONCEPT hero visualization.
 *
 * Keyboard: left/right arrows move selection (ARIA tablist semantics).
 */
export function Tabs({ items, value, onChange, tone = 'cyan', rightSlot }: TabsProps) {
  const groupId = useId();

  const move = (dir: 1 | -1) => {
    const i = items.findIndex((t) => t.id === value);
    if (i < 0) return;
    const next = (i + dir + items.length) % items.length;
    onChange(items[next].id);
  };

  return (
    <div className="flex items-center justify-between gap-3 border-b border-void-5">
      <div role="tablist" aria-label="View mode" className="flex">
        {items.map((t) => {
          const active = t.id === value;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`${groupId}-${t.id}`}
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(t.id)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  move(1);
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  move(-1);
                }
              }}
              className={`px-[14px] py-[9px] font-mono text-[11px] uppercase tracking-hud transition-colors ${
                active ? TONE[tone] : 'text-ink-500 hover:text-ink-300'
              }`}
            >
              [ {t.label} ]
            </button>
          );
        })}
      </div>
      {rightSlot ? (
        <div className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
          {rightSlot}
        </div>
      ) : null}
    </div>
  );
}
