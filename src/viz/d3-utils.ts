/**
 * D3 theming helpers — neon palette, scales and axis styling for the 2D
 * visualizations. Single source of truth so every D3 viz reads the same colors.
 *
 * D3 imports are surgical (`d3-scale`, not the whole library) per PLAN.md perf.
 */
import { scaleLinear } from 'd3-scale';

/** CP2077 palette as CSS strings — D3 SVG inherits these explicitly. */
export const D3_COLORS = {
  void0: '#0A0A0F',
  void1: '#0E0E16',
  void2: '#12121A',
  void3: '#1C1C2A',
  void4: '#2A2A3A',
  void5: '#3A3A4E',
  yellow: '#FCEE0A',
  cyan: '#05D9E8',
  magenta: '#FF2A6D',
  clean: '#00FF88',
  ink100: '#F5F5FA',
  ink300: '#E0E0E0',
  ink500: '#A0A0B5',
  ink700: '#6E6E85',
} as const;

/**
 * Build a symmetric world->screen linear scale for a square viewport.
 * `domain` is the half-extent in world units (e.g. 5 => [-5, 5]).
 */
export function worldScale(pixels: number, domain: number, pad = 0) {
  const x = scaleLinear()
    .domain([-domain, domain])
    .range([pad, pixels - pad]);
  const y = scaleLinear()
    .domain([-domain, domain])
    .range([pixels - pad, pad]); // y flipped — screen y grows downward
  return { x, y };
}

/** Grid-line stroke props for the coordinate background. */
export const gridStroke = { stroke: D3_COLORS.void4, strokeWidth: 1 };

/** Axis-path stroke props (the x/y world axes through the origin). */
export const axisStroke = { stroke: D3_COLORS.void5, strokeWidth: 1.5 };

/** Default arrowhead marker dimensions in screen px. */
export const ARROW_HEAD = { length: 11, width: 8 };

/**
 * Drag-state stroke color: cyan at rest/hover, magenta while actively dragged.
 */
export function handleColor(active: boolean): string {
  return active ? D3_COLORS.magenta : D3_COLORS.cyan;
}

/** Clamp a value into [-domain, domain] — keeps draggable handles on-canvas. */
export function clampWorld(v: number, domain: number): number {
  return Math.max(-domain, Math.min(domain, v));
}

/** Round to a step (snap-to-grid). */
export function snap(v: number, step: number): number {
  return Math.round(v / step) * step;
}
