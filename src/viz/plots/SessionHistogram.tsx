/**
 * Session Histogram — distribution of tag outcomes across calibration chapters.
 *
 * PLAN.md scopes this as a "time-per-exercise distribution to spot outliers".
 * The MVP store does not capture per-exercise wall-clock time, so the honest
 * signal we DO have is the tag distribution: a stacked bar per chapter of
 * CLEAN / HOLD / FAIL counts — the same outlier-spotting purpose (which
 * chapters skew toward FAIL). Lazy-loaded with this module.
 */
import { calibrationChapters } from '../../data/calibrationProtocol';
import type { CalibrationState } from '../../types';
import { PLOTLY_CONFIG, plotlyLayout } from '../plotly-theme';
import { PlotlyChart } from './PlotlyChart';

export interface SessionHistogramProps {
  verdicts: CalibrationState['verdicts'];
}

export function SessionHistogram({ verdicts }: SessionHistogramProps) {
  const labels = calibrationChapters.map((c) => `CH ${c.number}`);
  const counts = { clean: [] as number[], hold: [] as number[], fail: [] as number[] };

  for (const ch of calibrationChapters) {
    const chV = verdicts[ch.id] ?? {};
    let clean = 0;
    let hold = 0;
    let fail = 0;
    for (const ex of ch.exercises) {
      const v = chV[ex.id];
      if (v === 'clean') clean += 1;
      else if (v === 'hold') hold += 1;
      else if (v === 'fail') fail += 1;
    }
    counts.clean.push(clean);
    counts.hold.push(hold);
    counts.fail.push(fail);
  }

  const data = [
    {
      type: 'bar',
      name: 'CLEAN',
      x: labels,
      y: counts.clean,
      marker: { color: '#00FF88' },
    },
    {
      type: 'bar',
      name: 'HOLD',
      x: labels,
      y: counts.hold,
      marker: { color: '#FCEE0A' },
    },
    {
      type: 'bar',
      name: 'FAIL',
      x: labels,
      y: counts.fail,
      marker: { color: '#FF3366' },
    },
  ];

  const layout = plotlyLayout({
    barmode: 'stack',
    showlegend: true,
    legend: {
      orientation: 'h',
      x: 0,
      y: 1.16,
      font: { family: 'JetBrains Mono, monospace', size: 9, color: '#A0A0B5' },
    },
    margin: { l: 40, r: 16, t: 30, b: 32 },
    yaxis: {
      dtick: 1,
      color: '#A0A0B5',
      gridcolor: '#2A2A3A',
      tickfont: { family: 'JetBrains Mono, monospace', size: 9, color: '#A0A0B5' },
    },
    xaxis: {
      color: '#A0A0B5',
      tickfont: { family: 'JetBrains Mono, monospace', size: 10, color: '#A0A0B5' },
    },
  });

  return (
    <PlotlyChart
      data={data}
      layout={layout}
      config={PLOTLY_CONFIG}
      height={220}
      ariaLabel="Tag outcome distribution by chapter"
    />
  );
}

export default SessionHistogram;
