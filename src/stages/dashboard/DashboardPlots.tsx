import { Suspense, lazy, useMemo } from 'react';
import { Panel } from '../../components/hud/Panel';
import {
  deriveCalibrationProgress,
  deriveReport,
  deriveSetupProgress,
} from '../../lib/derive';
import { useStore } from '../../store/rootStore';

// Each plot is its own lazy import — the plotly chunk only loads when the
// Dashboard actually has data to plot (CLAUDE.md lazy-viz rule).
const ProgressBullet = lazy(() => import('../../viz/plots/ProgressBullet'));
const CalibrationHeatmap = lazy(() => import('../../viz/plots/CalibrationHeatmap'));
const SessionHistogram = lazy(() => import('../../viz/plots/SessionHistogram'));

const PLOT_FALLBACK = (
  <p className="font-mono text-xs uppercase tracking-hud text-neon-cyan-500">
    {'FETCHING PLOT // STAND BY'}
  </p>
);

/**
 * Dashboard plot strip — Progress Bullet always; the Calibration Heatmap +
 * tag-distribution histogram appear once Calibration has any tagged data.
 *
 * The whole strip is composed of `lazy()` plots, so the heavy plotly chunk
 * stays out of the Dashboard cold-start until a plot mounts (which only
 * happens once Calibration data exists, never on a first-run paint).
 */
export function DashboardPlots() {
  const setup = useStore((s) => s.setup);
  const calibration = useStore((s) => s.calibration);

  const setupProgress = useMemo(() => deriveSetupProgress(setup), [setup]);
  const calProgress = useMemo(
    () => deriveCalibrationProgress(calibration),
    [calibration],
  );
  const hasCalData = useMemo(
    () => deriveReport(calibration.verdicts) !== null,
    [calibration.verdicts],
  );
  const phase1Reached = Boolean(calibration.report?.sealed);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <Panel chamfer="md" tone="cyan" brackets noHover>
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-neon-cyan-500">
            [ STAGE PROGRESS ]
          </span>
          <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
            SETUP · CALIBRATION · PHASE 1
          </span>
        </div>
        <Suspense fallback={PLOT_FALLBACK}>
          <ProgressBullet
            setup={setupProgress}
            calibration={calProgress}
            phase1Reached={phase1Reached}
          />
        </Suspense>
      </Panel>

      {hasCalData ? (
        <Panel chamfer="md" tone="magenta" brackets noHover>
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-neon-magenta-500">
              [ TAG DISTRIBUTION ]
            </span>
            <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
              PER-CHAPTER OUTCOMES
            </span>
          </div>
          <Suspense fallback={PLOT_FALLBACK}>
            <SessionHistogram verdicts={calibration.verdicts} />
          </Suspense>
        </Panel>
      ) : null}

      {hasCalData ? (
        <Panel chamfer="md" brackets noHover className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
              [ CALIBRATION HEATMAP ]
            </span>
            <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
              ROWS: CHAPTERS · COLS: EXERCISES
            </span>
          </div>
          <Suspense fallback={PLOT_FALLBACK}>
            <CalibrationHeatmap verdicts={calibration.verdicts} />
          </Suspense>
        </Panel>
      ) : null}
    </div>
  );
}
