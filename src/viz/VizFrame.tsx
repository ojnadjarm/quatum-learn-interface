import type { ReactNode } from 'react';
import { Panel } from '../components/hud/Panel';

export interface VizFrameProps {
  /** Chapter eyebrow, e.g. `CH 5 · EIGENVALUES`. */
  eyebrow: string;
  /** One-line concept summary shown above the canvas. */
  caption: string;
  /** The plot / canvas surface. */
  children: ReactNode;
  /** Optional control column rendered beside the canvas on wide layouts. */
  controls?: ReactNode;
}

/**
 * Shared chrome for every `viz/concepts/*` hero visualization — a chamfered
 * cyan panel with the concept eyebrow + caption, a void-0 canvas surface and
 * an optional control column. Keeps all six concept viz visually consistent.
 */
export function VizFrame({ eyebrow, caption, children, controls }: VizFrameProps) {
  return (
    <Panel chamfer="md" tone="cyan" brackets noHover className="px-[22px] py-[20px]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-neon-cyan-500">
          {eyebrow}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
          {'CONCEPT // INTERACTIVE'}
        </span>
      </div>
      <p className="mb-4 font-mono text-xs leading-5 text-ink-300">{caption}</p>
      <div
        className={
          controls
            ? 'grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_300px]'
            : 'flex flex-col gap-4'
        }
      >
        <div
          style={{
            clipPath:
              'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)',
          }}
          className="relative bg-void-0 shadow-[inset_0_0_0_1px_rgba(5,217,232,0.30)]"
        >
          {children}
        </div>
        {controls ? <div className="flex flex-col gap-3">{controls}</div> : null}
      </div>
    </Panel>
  );
}
