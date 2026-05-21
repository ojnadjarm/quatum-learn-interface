/**
 * Progress Bullet — per-stage horizontal bars showing how far the operator has
 * advanced: Setup tasks logged, Calibration exercises tagged, Phase 1+ locked.
 *
 * Reads derived progress; no store writes. Plotly is lazy-loaded with this
 * module so it stays out of the Dashboard cold-start.
 */
import type { CalibrationProgress, SetupProgress } from '../../lib/derive';
import { PLOTLY_CONFIG, plotlyLayout } from '../plotly-theme';
import { PlotlyChart } from './PlotlyChart';

export interface ProgressBulletProps {
  setup: SetupProgress;
  calibration: CalibrationProgress;
  /** Whether the calibration report has been sealed (Phase 1 reached). */
  phase1Reached: boolean;
}

export function ProgressBullet({
  setup,
  calibration,
  phase1Reached,
}: ProgressBulletProps) {
  const rows = [
    { label: 'SETUP', done: setup.done, total: setup.total, color: '#05D9E8' },
    {
      label: 'CALIBRATION',
      done: calibration.tagged,
      total: calibration.total,
      color: '#FF2A6D',
    },
    {
      label: 'PHASE 1',
      done: phase1Reached ? 0 : 0,
      total: 1,
      color: '#FCEE0A',
    },
  ];

  const data = [
    // background track
    {
      type: 'bar',
      orientation: 'h',
      y: rows.map((r) => r.label),
      x: rows.map((r) => r.total),
      marker: { color: '#1C1C2A', line: { color: '#2A2A3A', width: 1 } },
      hoverinfo: 'skip',
      width: 0.52,
    },
    // filled progress
    {
      type: 'bar',
      orientation: 'h',
      y: rows.map((r) => r.label),
      x: rows.map((r) => r.done),
      marker: { color: rows.map((r) => r.color) },
      text: rows.map((r) => `${r.done}/${r.total}`),
      textposition: 'outside',
      textfont: { family: 'JetBrains Mono, monospace', size: 10, color: '#F5F5FA' },
      hovertemplate: '%{y}: %{x} / %{customdata}<extra></extra>',
      customdata: rows.map((r) => r.total),
      width: 0.32,
    },
  ];

  const layout = plotlyLayout({
    barmode: 'overlay',
    margin: { l: 92, r: 40, t: 8, b: 24 },
    xaxis: {
      showgrid: false,
      zeroline: false,
      color: '#6E6E85',
      tickfont: { family: 'JetBrains Mono, monospace', size: 9, color: '#6E6E85' },
    },
    yaxis: {
      color: '#A0A0B5',
      tickfont: { family: 'JetBrains Mono, monospace', size: 10, color: '#A0A0B5' },
      gridcolor: 'rgba(0,0,0,0)',
    },
  });

  return (
    <PlotlyChart
      data={data}
      layout={layout}
      config={PLOTLY_CONFIG}
      height={180}
      ariaLabel={`Stage progress — setup ${setup.done} of ${setup.total} tasks, calibration ${calibration.tagged} of ${calibration.total} exercises tagged`}
    />
  );
}

export default ProgressBullet;
