import { useParams } from 'react-router-dom';
import { RoutePlaceholder } from './RoutePlaceholder';

/** [VIEW /phases/:id] Phase Preview — locked in MVP. Built in Phase D. */
export function PhaseRoute() {
  const { id } = useParams();
  return (
    <RoutePlaceholder
      route="PHASE PREVIEW"
      note={`PHASE: ${id ?? 'UNSET'} — LOCKED-PREVIEW DETAILS — PENDING (PHASE D)`}
    />
  );
}
