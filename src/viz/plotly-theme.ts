/**
 * Plotly dark CP2077 theme — layout + colorway in the neon palette.
 *
 * Every Plotly plot (`viz/plots/*`) spreads `plotlyLayout()` into its layout so
 * the dark void background, ink-toned axes and JetBrains Mono font stay
 * consistent. Per PLAN.md § "Plotly + R3F + D3 — dark-mode setup".
 */
/** Minimal Plotly layout shape — `plotly.js-basic-dist` ships no types. */
type Layout = Record<string, unknown>;

const VOID_0 = '#0A0A0F';
const VOID_2 = '#12121A';
const VOID_4 = '#2A2A3A';
const INK_500 = '#A0A0B5';
const INK_100 = '#F5F5FA';

/** Trace colorway — cyan primary, magenta secondary, yellow tertiary. */
export const PLOTLY_COLORWAY = ['#05D9E8', '#FF2A6D', '#FCEE0A', '#00FF88'];

/** Cyan -> magenta heatmap colorscale on the dark void. */
export const NEON_COLORSCALE: Array<[number, string]> = [
  [0, '#1C1C2A'],
  [0.25, '#0A4A52'],
  [0.5, '#05D9E8'],
  [0.75, '#A8245A'],
  [1, '#FF2A6D'],
];

/** Hide the modebar / disable zoom — these plots are read-only HUD chrome. */
export const PLOTLY_CONFIG = {
  displayModeBar: false,
  responsive: true,
  staticPlot: false,
} as const;

const MONO = 'JetBrains Mono, monospace';

/** Shared axis styling — ink-toned ticks, void gridlines. */
const axisBase: Record<string, unknown> = {
  color: INK_500,
  gridcolor: VOID_4,
  zerolinecolor: VOID_4,
  linecolor: VOID_4,
  tickfont: { family: MONO, size: 10, color: INK_500 },
  titlefont: { family: MONO, size: 11, color: INK_500 },
};

/**
 * Base Plotly layout in the CP2077 palette. Spread into a plot's layout and
 * override `xaxis`/`yaxis` titles, height, etc. per plot.
 */
export function plotlyLayout(overrides: Layout = {}): Layout {
  return {
    paper_bgcolor: VOID_0,
    plot_bgcolor: VOID_2,
    font: { family: MONO, size: 11, color: INK_100 },
    colorway: PLOTLY_COLORWAY,
    margin: { l: 56, r: 20, t: 28, b: 44 },
    showlegend: false,
    xaxis: { ...axisBase },
    yaxis: { ...axisBase },
    hoverlabel: {
      bgcolor: VOID_2,
      bordercolor: '#05D9E8',
      font: { family: MONO, size: 11, color: INK_100 },
    },
    ...overrides,
  };
}
