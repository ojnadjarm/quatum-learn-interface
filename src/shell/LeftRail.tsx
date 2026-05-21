import { NavLink } from 'react-router-dom';
import type { Stage } from '../lib/derive';

/** A navigable rail entry. */
interface NavEntry {
  to: string;
  label: string;
  /** End-match the route (used for the index route). */
  end?: boolean;
}

/** A locked rail entry — visible but non-navigable in the MVP. */
interface LockedEntry {
  label: string;
}

const STAGE_NAV: readonly NavEntry[] = [
  { to: '/setup', label: 'SETUP' },
  { to: '/calibration', label: 'CALIB.' },
];

const LOCKED_PHASES: readonly LockedEntry[] = [
  { label: 'PHASE 1' },
  { label: 'PHASE 2' },
  { label: 'PHASE 3' },
  { label: 'PHASE 4' },
  { label: 'RAMP' },
];

const TOOL_NAV: readonly NavEntry[] = [
  { to: '/log', label: 'LOG' },
  { to: '/', label: 'DASHBOARD', end: true },
];

/** 4px chamfer matching `.nav-item` in the dashboard mockup. */
const ITEM_CLIP =
  'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)';

const ITEM_BASE =
  'flex items-center gap-[10px] px-3 py-2 font-mono text-xs font-medium uppercase tracking-hud-wide transition-colors duration-[120ms]';

export interface LeftRailProps {
  /** The stage the operator is currently on — drives the active marker. */
  stage: Stage;
}

/**
 * Persistent LeftRail — stage + tool navigation.
 *
 * NavLink active state is yellow-inset (`shadow-panel-inset-strong`). The five
 * Phase cards are locked: rendered dim, `aria-disabled`, removed from the tab
 * order. The rail lives in the stable shell frame and never remounts on route
 * change. No `neon-pulse` here (one-per-screen rule — Dashboard's CTA owns it).
 */
export function LeftRail({ stage }: LeftRailProps) {
  return (
    <nav
      aria-label="Stage navigation"
      className="flex w-[200px] flex-col gap-[6px] bg-void-1 p-4 shadow-[inset_-1px_0_0_#3A3A4E]"
    >
      <span className="px-1 pb-[6px] font-mono text-[11px] uppercase tracking-hud-wide text-ink-500">
        / NAV
      </span>

      {STAGE_NAV.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          style={{ clipPath: ITEM_CLIP }}
          className={({ isActive }) =>
            [
              ITEM_BASE,
              isActive
                ? 'bg-[rgba(252,238,10,0.06)] text-neon-yellow-500 shadow-[inset_0_0_0_1px_#FCEE0A,0_0_8px_rgba(252,238,10,0.30)]'
                : 'text-ink-300 hover:bg-void-3 hover:text-ink-100 hover:shadow-[inset_0_0_0_1px_#3A3A4E]',
            ].join(' ')
          }
        >
          {({ isActive }) => (
            <>
              <span
                aria-hidden="true"
                className={`inline-block w-[14px] text-center ${
                  isActive ? 'text-neon-yellow-500' : 'text-ink-700'
                }`}
              >
                {'▣'}
              </span>
              <span>{item.label}</span>
            </>
          )}
        </NavLink>
      ))}

      {LOCKED_PHASES.map((item) => (
        <span
          key={item.label}
          title="Locked — pending stage progression"
          style={{ clipPath: ITEM_CLIP }}
          className={`${ITEM_BASE} cursor-not-allowed text-ink-700`}
        >
          <span aria-hidden="true" className="inline-block w-[14px] text-center">
            {'░'}
          </span>
          <span>{item.label}</span>
          <span className="sr-only"> (locked)</span>
        </span>
      ))}

      <hr className="mx-1 my-[10px] h-px border-0 bg-gradient-to-r from-transparent via-void-5 to-transparent" />

      <span className="px-1 pb-[6px] font-mono text-[11px] uppercase tracking-hud-wide text-ink-500">
        / TOOLS
      </span>
      {TOOL_NAV.map((item) => (
        <NavLink
          key={item.to + item.label}
          to={item.to}
          end={item.end}
          style={{ clipPath: ITEM_CLIP }}
          className={({ isActive }) =>
            [
              ITEM_BASE,
              isActive
                ? 'bg-[rgba(252,238,10,0.06)] text-neon-yellow-500 shadow-[inset_0_0_0_1px_#FCEE0A,0_0_8px_rgba(252,238,10,0.30)]'
                : 'text-ink-300 hover:bg-void-3 hover:text-ink-100 hover:shadow-[inset_0_0_0_1px_#3A3A4E]',
            ].join(' ')
          }
        >
          <span aria-hidden="true" className="inline-block w-[14px] text-center">
            /
          </span>
          <span>{item.label}</span>
        </NavLink>
      ))}

      <div className="mt-auto flex flex-col gap-1 px-1 pt-3">
        <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
          BUILD v0.1.0
        </span>
        <span className="font-mono text-[10px] uppercase tracking-hud-wide text-neon-cyan-500">
          {`SYS // ${stage === 'setup' ? 'BOOTSTRAP' : 'READY'}`}
        </span>
      </div>
    </nav>
  );
}
