import { useState } from 'react';
import { GlowButton } from '../../components/hud/GlowButton';
import { Panel } from '../../components/hud/Panel';
import { calibrationChapters } from '../../data/calibrationProtocol';
import { useStore } from '../../store/rootStore';
import { ShipComposerModal } from './ShipComposerModal';

/** Exercise label from an exercise id, falling back to the id. */
function exerciseLabel(exerciseId: string): string {
  for (const ch of calibrationChapters) {
    const ex = ch.exercises.find((e) => e.id === exerciseId);
    if (ex) return `AXLER.CH${ch.number}.${ex.label}`;
  }
  return exerciseId.toUpperCase();
}

/** `HH:MM` of an ISO timestamp. */
function clockOf(iso: string): string {
  return iso.slice(11, 16);
}

/**
 * Dashboard Ship Queue panel — CLAUDE.md anti-click-and-leave mechanism #2.
 *
 * Lists every exercise flagged `THIS CLICKED` in a session; each row has a
 * `[ SHIP ]` button that opens the Ship Composer. Shipped items show their
 * post URL and drop the SHIP affordance. Renders the `QUEUE EMPTY · STAND BY`
 * empty state when no clicks are pending.
 */
export function ShipQueueStrip() {
  const items = useStore((s) => s.shipQueue.items);
  const [composeId, setComposeId] = useState<string | null>(null);

  const pending = items.filter((it) => !it.shipped);

  return (
    <>
      <Panel
        chamfer="md"
        tone="magenta"
        brackets
        noHover
        className="flex flex-col gap-3"
      >
        <div className="flex items-center justify-between">
          <p className="font-mono text-[11px] font-medium uppercase tracking-hud text-neon-magenta-500">
            SHIP QUEUE: {String(pending.length).padStart(2, '0')} PENDING
          </p>
          <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
            {pending.length > 0 ? 'CLICKED · AWAITING POST URL' : 'NO CLICKS YET'}
          </span>
        </div>

        {items.length === 0 ? (
          <p className="font-mono text-[12px] uppercase tracking-hud text-ink-500">
            <span className="mr-2 text-neon-magenta-500">{'>'}</span>
            QUEUE EMPTY · STAND BY
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {items.map((it) => (
              <div
                key={it.id}
                style={{
                  clipPath:
                    'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
                }}
                className="flex flex-wrap items-center justify-between gap-3 bg-void-3 px-4 py-[10px] shadow-[inset_0_0_0_1px_#2A2A3A]"
              >
                <span className="font-mono text-xs uppercase tracking-hud text-ink-100">
                  {exerciseLabel(it.exerciseId)}
                  <span className="ml-2 text-ink-500">
                    {it.shipped
                      ? `· SHIPPED ${clockOf(it.shipped.at)}`
                      : `· CLICKED ${clockOf(it.capturedAt)}`}
                  </span>
                </span>
                {it.shipped ? (
                  it.shipped.postUrl ? (
                    <span className="max-w-[200px] truncate font-mono text-[10px] text-neon-cyan-500">
                      {it.shipped.postUrl}
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-hud-wide text-status-clean-500">
                      SHIPPED
                    </span>
                  )
                ) : (
                  <GlowButton
                    variant="primary"
                    size="sm"
                    onClick={() => setComposeId(it.id)}
                  >
                    SHIP
                  </GlowButton>
                )}
              </div>
            ))}
          </div>
        )}
      </Panel>

      <ShipComposerModal
        open={composeId !== null}
        onClose={() => setComposeId(null)}
        itemId={composeId}
      />
    </>
  );
}
