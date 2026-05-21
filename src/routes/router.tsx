import { createHashRouter } from 'react-router-dom';
import { AppShell } from '../shell/AppShell';
import { CalibrationOverviewRoute } from './CalibrationRoute';
import { CalibrationReportRoute } from './CalibrationRoute';
import { CalibrationSessionRoute } from './CalibrationRoute';
import { DashboardRoute } from './DashboardRoute';
import { EigenvalueDemoRoute } from './EigenvalueDemoRoute';
import { LogRoute } from './LogRoute';
import { NotFoundRoute } from './NotFoundRoute';
import { PhaseRoute } from './PhaseRoute';
import { SetupRoute } from './SetupRoute';

/**
 * HASH router — `createHashRouter` is required for `file://` compatibility:
 * the built `dist/index.html` must route correctly when opened from disk.
 *
 * Calibration nests three sub-routes (overview / session / report) per
 * PLAN.md § "Information architecture".
 */
export const router = createHashRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardRoute /> },
      { path: 'setup', element: <SetupRoute /> },
      {
        path: 'calibration',
        children: [
          { index: true, element: <CalibrationOverviewRoute /> },
          { path: 'session/:chapterId', element: <CalibrationSessionRoute /> },
          { path: 'report', element: <CalibrationReportRoute /> },
        ],
      },
      { path: 'log', element: <LogRoute /> },
      { path: 'phases/:id', element: <PhaseRoute /> },
      { path: 'eigenvalue-demo', element: <EigenvalueDemoRoute /> },
      { path: '*', element: <NotFoundRoute /> },
    ],
  },
]);
