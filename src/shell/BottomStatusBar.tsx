import { useState } from 'react';
import { IntentionEditorModal } from '../stages/dashboard/IntentionEditorModal';
import { useStore } from '../store/rootStore';

/**
 * Persistent BottomStatusBar — the active Implementation Intention.
 *
 * Renders the canonical IF/THEN string (`WHEN <TRIGGER> → <ACTION>`,
 * components-spec § 3) and opens the editor modal on click. When no intention
 * is set it shows the empty-state fallback copy. Lives in the stable shell
 * frame; does not remount on navigation.
 */
export function BottomStatusBar() {
  const intention = useStore((s) => s.intention.current);
  const [editorOpen, setEditorOpen] = useState(false);

  return (
    <>
      <footer className="flex h-10 items-center justify-between gap-6 bg-void-1 px-6 font-mono text-xs tracking-[0.04em] text-ink-300 shadow-[inset_0_1px_0_#3A3A4E]">
        <button
          type="button"
          onClick={() => setEditorOpen(true)}
          aria-label="Edit implementation intention"
          className="flex min-w-0 flex-1 items-center gap-[10px] text-left"
        >
          <span className="font-medium uppercase tracking-hud-wide text-neon-cyan-500">
            IF / THEN
          </span>
          <span aria-hidden="true" className="text-neon-magenta-500">
            {'▸'}
          </span>
          {intention ? (
            <span className="truncate uppercase text-ink-100">
              {`WHEN ${intention.ifClause} → ${intention.thenClause}`.toUpperCase()}
            </span>
          ) : (
            <span className="truncate uppercase text-ink-500">
              NO INTENTION SET &middot; SET IF/THEN TO PROCEED
            </span>
          )}
          <span className="ml-2 hidden text-[11px] text-ink-700 sm:inline">
            {'// CLICK TO EDIT'}
          </span>
        </button>

        <span className="inline-flex shrink-0 items-center gap-2 text-[11px] uppercase tracking-hud-wide text-status-clean-500 [text-shadow:0_0_6px_rgba(0,255,136,0.45)]">
          <span
            aria-hidden="true"
            className="h-2 w-2 bg-status-clean-500 shadow-[0_0_8px_#00FF88]"
          />
          STATE: {intention ? 'READY' : 'STANDBY'}
        </span>
      </footer>

      <IntentionEditorModal open={editorOpen} onClose={() => setEditorOpen(false)} />
    </>
  );
}
