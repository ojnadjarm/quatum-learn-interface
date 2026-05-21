import { HudHeader } from '../components/hud/HudHeader';
import { Panel } from '../components/hud/Panel';

/**
 * Skeleton-route shell. Renders the route name inside a real HUD panel so
 * navigation visibly resolves within the persistent frame. Real route UI is
 * built in Phases C-E — these placeholders are intentionally still stubs.
 */
export function RoutePlaceholder({
  route,
  note,
}: {
  route: string;
  note?: string;
}) {
  return (
    <Panel chamfer="md" brackets noHover>
      <HudHeader meta="SKELETON">{route}</HudHeader>
      <p className="mt-4 font-mono text-sm leading-6 text-ink-500">
        {note ?? 'SKELETON // AWAITING IMPLEMENTATION'}
      </p>
    </Panel>
  );
}
