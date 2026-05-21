import { deriveReport } from '../lib/derive';
import { ActiveStageHero } from '../stages/dashboard/ActiveStageHero';
import { DashboardPlots } from '../stages/dashboard/DashboardPlots';
import { ImplementationIntentionCard } from '../stages/dashboard/ImplementationIntentionCard';
import { PhaseRoadmap } from '../stages/dashboard/PhaseRoadmap';
import { ShipQueueStrip } from '../stages/dashboard/ShipQueueStrip';
import { StatusLogPreview } from '../stages/dashboard/StatusLogPreview';
import { useStore } from '../store/rootStore';

/**
 * [VIEW /] Dashboard — the landing route.
 *
 * Composes ActiveStageHero (sole `pulse` owner), the IF/THEN card, the Ship
 * Queue panel, the Status Log preview, and the Phase Roadmap. Empty/first-run
 * states are real app behavior (no intention → pulsing `[ SET IF/THEN ]`;
 * empty queue / log → stand-by copy) — the mockup's dev toggle was a device.
 *
 * `DashboardPlots` (Plotly) is mounted ONLY once Calibration has tagged data —
 * so a first-run / cold Dashboard never pulls the heavy plotly chunk.
 */
export function DashboardRoute() {
  const verdicts = useStore((s) => s.calibration.verdicts);
  const hasCalData = deriveReport(verdicts) !== null;

  return (
    <div className="flex flex-col gap-5">
      <ActiveStageHero />
      <ImplementationIntentionCard />
      <ShipQueueStrip />
      {hasCalData ? <DashboardPlots /> : null}
      <StatusLogPreview />
      <PhaseRoadmap />
    </div>
  );
}
