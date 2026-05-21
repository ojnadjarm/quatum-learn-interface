/**
 * Ambient module shims for vendor packages that ship no TypeScript types
 * and have no @types package. Phase D/E flesh out usage; these keep the
 * Phase A scaffold type-checking.
 */

declare module 'react-katex' {
  import type { ComponentType } from 'react';
  interface MathProps {
    math: string;
    errorColor?: string;
    renderError?: (error: Error) => JSX.Element;
    settings?: Record<string, unknown>;
  }
  export const InlineMath: ComponentType<MathProps>;
  export const BlockMath: ComponentType<MathProps>;
}

declare module 'plotly.js-basic-dist';

declare module 'react-plotly.js' {
  import type { ComponentType } from 'react';
  const Plot: ComponentType<Record<string, unknown>>;
  export default Plot;
}

declare module 'react-plotly.js/factory' {
  import type { ComponentType } from 'react';
  const createPlotlyComponent: (
    plotly: unknown,
  ) => ComponentType<Record<string, unknown>>;
  export default createPlotlyComponent;
}
