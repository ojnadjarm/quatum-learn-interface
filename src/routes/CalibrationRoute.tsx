import { useParams } from 'react-router-dom';
import { CalibrationOverview } from '../stages/calibration/CalibrationOverview';
import { CalibrationReport } from '../stages/calibration/CalibrationReport';
import { CalibrationSession } from '../stages/calibration/CalibrationSession';

/** [VIEW /calibration] Calibration Overview — 4-step launchpad. */
export function CalibrationOverviewRoute() {
  return <CalibrationOverview />;
}

/** [VIEW /calibration/session/:chapterId] blocking keyboard-first session. */
export function CalibrationSessionRoute() {
  const { chapterId } = useParams();
  return <CalibrationSession chapterId={chapterId ?? ''} />;
}

/** [VIEW /calibration/report] generated report + SEAL gate. */
export function CalibrationReportRoute() {
  return <CalibrationReport />;
}
