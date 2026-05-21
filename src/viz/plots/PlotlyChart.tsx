import Plotly from 'plotly.js-basic-dist';
/**
 * Plotly chart wrapper — binds `react-plotly.js` to `plotly.js-basic-dist`
 * (the ~400KB build, all we need for line/bar/heatmap per PLAN.md perf).
 *
 * This module is only ever reached through a `lazy()` import of a `plots/*`
 * component, so the heavy plotly chunk stays out of the Dashboard cold-start.
 */
import createPlotlyComponent from 'react-plotly.js/factory';

const Plot = createPlotlyComponent(Plotly);

export interface PlotlyChartProps {
  data: unknown[];
  layout: Record<string, unknown>;
  config?: Record<string, unknown>;
  /** CSS height for the plot container. */
  height?: number;
  ariaLabel: string;
}

export function PlotlyChart({
  data,
  layout,
  config,
  height = 280,
  ariaLabel,
}: PlotlyChartProps) {
  return (
    <div role="img" aria-label={ariaLabel} style={{ width: '100%', height }}>
      <Plot
        data={data}
        layout={{ autosize: true, ...layout }}
        config={config}
        useResizeHandler
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
