import { Panel } from '../../components/hud/Panel';
import { phases } from '../../data/phases';

/** Padlock glyph — hand-authored SVG (no icon library; CLAUDE.md). */
function LockIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <rect x="5" y="11" width="14" height="9" />
      <path d="M8 11 V8 a4 4 0 0 1 8 0 V11" />
      <line x1="12" y1="14" x2="12" y2="17" />
    </svg>
  );
}

/**
 * Dashboard Phase Roadmap — 5 informational locked-phase cards.
 *
 * Plain names, plan-meta from `data/phases.ts`. Per Round 0.4 P2 the cards are
 * NOT focusable (`tabindex` removed, `cursor: default`) — they are read-only
 * trajectory chrome, not interactive controls.
 */
export function PhaseRoadmap() {
  return (
    <Panel chamfer="md" brackets noHover className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
          TRAJECTORY
        </p>
        <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
          05 PHASES · LOCKED PENDING APPROVAL
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {phases.map((p) => (
          <div
            key={p.id}
            // Not focusable — informational only (Round 0.4 P2).
            style={{
              cursor: 'default',
              clipPath:
                'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)',
            }}
            className="flex flex-col gap-2 bg-void-3 px-4 py-3 shadow-[inset_0_0_0_1px_#2A2A3A]"
          >
            <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
              {p.display}
            </span>
            <span className="font-display text-sm font-bold uppercase tracking-hud text-ink-300">
              {p.name}
            </span>
            <p className="font-mono text-[10px] leading-4 text-ink-500">{p.oneLiner}</p>
            <div className="mt-1 flex items-center gap-2 text-ink-700">
              <LockIcon />
              <span className="font-mono text-[9px] uppercase tracking-hud-wide">
                {'▣'} LOCKED · {p.hours}H
              </span>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
