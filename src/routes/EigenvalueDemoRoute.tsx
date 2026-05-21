import { Suspense, lazy } from 'react';
import { Panel } from '../components/hud/Panel';

const EigenvalueDemo = lazy(() => import('../viz/concepts/EigenvalueDemo'));

/**
 * [VIEW /eigenvalue-demo] Standalone R3F eigenvalue visualization.
 *
 * Renders the Ch 5 hero viz at a larger canvas height. The viz (and the heavy
 * three chunk) is `lazy()`-imported so this route never weighs on the
 * Dashboard cold-start.
 */
export function EigenvalueDemoRoute() {
  return (
    <div className="flex flex-col gap-5">
      <header className="border-b border-void-5 pb-[18px]">
        <h1 className="font-display text-[30px] font-black uppercase leading-[36px] tracking-hud text-neon-cyan-500 [text-shadow:0_0_18px_rgba(5,217,232,0.30)]">
          EIGENVALUE DEMO <span className="text-neon-magenta-500">{'//'}</span> CH 5
        </h1>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-hud text-ink-500">
          3D ROTATION · FIXED-AXIS EIGENVECTOR · LIVE ANALYTIC SPECTRUM
        </p>
      </header>
      <Suspense
        fallback={
          <Panel chamfer="md" tone="cyan" brackets noHover>
            <p className="font-mono text-xs uppercase tracking-hud text-neon-cyan-500">
              {'FETCHING VIZ // EIGENVALUEDEMO · R3F SCENE'}
            </p>
          </Panel>
        }
      >
        <EigenvalueDemo height={520} />
      </Suspense>
    </div>
  );
}
