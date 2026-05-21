import { useEffect, useState } from 'react';
import { GlowButton } from '../../components/hud/GlowButton';
import { Modal } from '../../components/primitives/Modal';
import { useStore } from '../../store/rootStore';

export interface IntentionEditorModalProps {
  open: boolean;
  onClose: () => void;
}

/** Render the canonical IF/THEN string: `WHEN <if> → <then>`. */
function previewString(ifClause: string, thenClause: string): string {
  const trig = ifClause.trim() || '<TRIGGER>';
  const act = thenClause.trim() || '<ACTION>';
  return `WHEN ${trig} → ${act}`.toUpperCase();
}

/**
 * Implementation Intention editor — structured IF/THEN composer.
 *
 * Two terminal-style fields (trigger + action) with a live canonical preview.
 * Saving writes through `setIntention`, which supersedes any prior intention
 * into history. The canonical render is `WHEN <TRIGGER> → <ACTION>`
 * (components-spec § 3 "Canonical templates").
 */
export function IntentionEditorModal({ open, onClose }: IntentionEditorModalProps) {
  const current = useStore((s) => s.intention.current);
  const setIntention = useStore((s) => s.setIntention);

  const [ifClause, setIfClause] = useState('');
  const [thenClause, setThenClause] = useState('');

  // Re-seed the fields from the active intention each time the modal opens.
  useEffect(() => {
    if (open) {
      setIfClause(current?.ifClause ?? '');
      setThenClause(current?.thenClause ?? '');
    }
  }, [open, current]);

  const valid = ifClause.trim().length > 0 && thenClause.trim().length > 0;

  const onCommit = () => {
    if (!valid) return;
    setIntention(ifClause, thenClause);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="IMPLEMENTATION INTENTION" tone="cyan">
      <div className="flex flex-col gap-4">
        <p className="font-mono text-xs leading-5 text-ink-500">
          PRE-COMMIT THE FIRST ACTION. ENVIRONMENTAL TRIGGER, IMPERATIVE ACTION. NO
          FIRST-PERSON. NO MOTIVATIONAL COPY.
        </p>

        <label className="flex flex-col gap-[6px]">
          <span className="font-mono text-[11px] uppercase tracking-hud-wide text-neon-cyan-500">
            {'WHEN // TRIGGER'}
          </span>
          <input
            value={ifClause}
            onChange={(e) => setIfClause(e.target.value)}
            placeholder="ALARM RINGS @ 06:30"
            spellCheck={false}
            autoComplete="off"
            className="bg-void-3 px-3 py-2 font-mono text-[13px] uppercase text-ink-100 caret-neon-cyan-500 shadow-[inset_0_0_0_1px_#3A3A4E] outline-none placeholder:text-ink-700 focus:shadow-[inset_0_0_0_1px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)]"
          />
        </label>

        <label className="flex flex-col gap-[6px]">
          <span className="font-mono text-[11px] uppercase tracking-hud-wide text-neon-magenta-500">
            {'THEN // ACTION'}
          </span>
          <input
            value={thenClause}
            onChange={(e) => setThenClause(e.target.value)}
            placeholder="OPEN AXLER · BOOKMARK · 90 MIN · NO SIDEQUESTS"
            spellCheck={false}
            autoComplete="off"
            className="bg-void-3 px-3 py-2 font-mono text-[13px] uppercase text-ink-100 caret-neon-cyan-500 shadow-[inset_0_0_0_1px_#3A3A4E] outline-none placeholder:text-ink-700 focus:shadow-[inset_0_0_0_1px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)]"
          />
        </label>

        <div>
          <p className="mb-1 font-mono text-[10px] uppercase tracking-hud-wide text-ink-500">
            PREVIEW
          </p>
          <p className="border-l-2 border-neon-cyan-500 bg-void-3 py-2 pl-3 font-mono text-[13px] leading-5 text-ink-100">
            {previewString(ifClause, thenClause)}
          </p>
        </div>

        <div className="flex justify-end gap-3">
          <GlowButton variant="ghost" onClick={onClose}>
            ABORT
          </GlowButton>
          <GlowButton variant="primary" disabled={!valid} onClick={onCommit}>
            COMMIT
          </GlowButton>
        </div>
      </div>
    </Modal>
  );
}
