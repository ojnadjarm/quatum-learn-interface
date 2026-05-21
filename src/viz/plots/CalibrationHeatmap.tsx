/**
 * Calibration Heatmap — chapters × exercises, cells colored by tag verdict.
 *
 * Replaces the CSS-grid heatmap previously in `CalibrationReport.tsx`. Reads
 * live verdicts from the store; same data contract (`verdicts` map) so nothing
 * else changes. Plotly is lazy-loaded with this module.
 *
 * Rendered as a Plotly `scatter` grid of large square markers — `heatmap` is
 * NOT in `plotly.js-basic-dist`, so a marker grid gives the same cell-grid
 * read using a trace type the basic build supports.
 */
import { calibrationChapters } from '../../data/calibrationProtocol';
import type { CalibrationState } from '../../types';
import { PLOTLY_CONFIG, plotlyLayout } from '../plotly-theme';
import { PlotlyChart } from './PlotlyChart';

export interface CalibrationHeatmapProps {
  verdicts: CalibrationState['verdicts'];
}

/** Cell fill per tag — clean cyan · hold yellow · fail magenta · void empty. */
const TAG_FILL: Record<string, string> = {
  clean: '#05D9E8',
  hold: '#FCEE0A',
  fail: '#FF2A6D',
};
const EMPTY_FILL = '#1C1C2A';

export function CalibrationHeatmap({ verdicts }: CalibrationHeatmapProps) {
  const cols = Math.max(...calibrationChapters.map((c) => c.exercises.length));
  const colLabels = Array.from({ length: cols }, (_, i) => `EX ${i + 1}`);
  const rowLabels = calibrationChapters.map((c) => `CH ${c.number}`);

  const xs: number[] = [];
  const ys: number[] = [];
  const colors: string[] = [];
  const lineColors: string[] = [];
  const hover: string[] = [];

  calibrationChapters.forEach((ch, rowIdx) => {
    const chVerdicts = verdicts[ch.id] ?? {};
    for (let col = 0; col < cols; col += 1) {
      const ex = ch.exercises[col];
      const v = ex ? chVerdicts[ex.id] : undefined;
      xs.push(col);
      ys.push(rowIdx);
      colors.push(v ? TAG_FILL[v] : EMPTY_FILL);
      lineColors.push(v ? TAG_FILL[v] : '#2A2A3A');
      hover.push(
        ex ? `CH ${ch.number} · ${ex.label}: ${(v ?? 'untagged').toUpperCase()}` : '—',
      );
    }
  });

  const data = [
    {
      type: 'scatter',
      mode: 'markers',
      x: xs,
      y: ys,
      text: hover,
      hoverinfo: 'text',
      marker: {
        symbol: 'square',
        size: 34,
        color: colors,
        line: { color: lineColors, width: 1.5 },
      },
    },
  ];

  const layout = plotlyLayout({
    margin: { l: 52, r: 16, t: 28, b: 24 },
    xaxis: {
      side: 'top',
      tickmode: 'array',
      tickvals: colLabels.map((_, i) => i),
      ticktext: colLabels,
      range: [-0.6, cols - 0.4],
      showgrid: false,
      zeroline: false,
      color: '#A0A0B5',
      tickfont: { family: 'JetBrains Mono, monospace', size: 10, color: '#A0A0B5' },
    },
    yaxis: {
      tickmode: 'array',
      tickvals: rowLabels.map((_, i) => i),
      ticktext: rowLabels,
      range: [rowLabels.length - 0.5, -0.5],
      showgrid: false,
      zeroline: false,
      color: '#A0A0B5',
      tickfont: { family: 'JetBrains Mono, monospace', size: 10, color: '#A0A0B5' },
    },
  });

  return (
    <PlotlyChart
      data={data}
      layout={layout}
      config={PLOTLY_CONFIG}
      height={260}
      ariaLabel="Calibration heatmap — chapters by exercise, colored by tag"
    />
  );
}

export default CalibrationHeatmap;
