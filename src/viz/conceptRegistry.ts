/**
 * Concept-viz registry — maps a chapter's `heroVizId` to a `lazy()`-imported
 * component. Each viz is its own dynamic import so the heavy three/d3/plotly
 * chunks only load when a CONCEPT tab actually mounts (CLAUDE.md lazy rule).
 */
import { type ComponentType, lazy } from 'react';

/** Concept viz may take optional layout props (e.g. EigenvalueDemo `height`). */
type VizComponent = ComponentType<{ height?: number }>;

/** heroVizId -> lazy concept component. */
export const conceptViz: Record<string, ReturnType<typeof lazy<VizComponent>>> = {
  VectorSpaceDemo: lazy(() => import('./concepts/VectorSpaceDemo')),
  BasisChangeDemo: lazy(() => import('./concepts/BasisChangeDemo')),
  LinearMapDemo: lazy(() => import('./concepts/LinearMapDemo')),
  EigenvalueDemo: lazy(() => import('./concepts/EigenvalueDemo')),
  GramSchmidtDemo: lazy(() => import('./concepts/GramSchmidtDemo')),
  SpectralTheoremDemo: lazy(() => import('./concepts/SpectralTheoremDemo')),
  SVDDemo: lazy(() => import('./concepts/SVDDemo')),
};

/** Resolve a heroVizId to its lazy component, or undefined if unknown. */
export function resolveConceptViz(heroVizId: string) {
  return conceptViz[heroVizId];
}
