import { useState } from 'react';
import { GlowButton } from '../../components/hud/GlowButton';
import { Panel } from '../../components/hud/Panel';
import { useStore } from '../../store/rootStore';
import { IntentionEditorModal } from './IntentionEditorModal';

/**
 * Dashboard Implementation Intention card.
 *
 * Renders the canonical `WHEN <TRIGGER> → <ACTION>` string (components-spec
 * § 3) and opens the editor. When no intention is set it shows the empty-state
 * `[ SET IF/THEN ]` CTA — which carries the sole `pulse` on a first-run
 * Dashboard (the RUN hero button is disabled until an intention exists).
 */
export function ImplementationIntentionCard() {
  const intention = useStore((s) => s.intention.current);
  const [editorOpen, setEditorOpen] = useState(false);
  const hasIntention = Boolean(intention);

  return (
    <>
      <Panel chamfer="md" brackets noHover className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[11px] font-medium uppercase tracking-hud text-neon-cyan-500">
            IMPLEMENTATION INTENTION
          </p>
          {hasIntention ? (
            <GlowButton variant="ghost" size="sm" onClick={() => setEditorOpen(true)}>
              [ EDIT ]
            </GlowButton>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
              FIRST ACTION REQUIRED
            </span>
          )}
        </div>

        {hasIntention && intention ? (
          <p className="border-l-2 border-neon-yellow-500 bg-void-3 py-3 pl-4 font-mono text-[14px] uppercase leading-6 tracking-hud text-ink-100">
            <span className="text-neon-yellow-500">WHEN</span>{' '}
            {intention.ifClause.toUpperCase()}{' '}
            <span className="text-neon-yellow-500">→</span>{' '}
            {intention.thenClause.toUpperCase()}
          </p>
        ) : (
          <div className="flex flex-col items-start gap-3 bg-void-3 px-4 py-4">
            <span className="font-mono text-[13px] uppercase tracking-hud text-ink-500">
              NO INTENTION SET
            </span>
            <GlowButton
              variant="primary"
              size="lg"
              pulse
              onClick={() => setEditorOpen(true)}
            >
              [ SET IF/THEN ]
            </GlowButton>
          </div>
        )}
      </Panel>

      <IntentionEditorModal open={editorOpen} onClose={() => setEditorOpen(false)} />
    </>
  );
}
