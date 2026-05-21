import { useEffect, useMemo, useState } from 'react';
import { GlowButton } from '../../components/hud/GlowButton';
import { TerminalInput } from '../../components/hud/TerminalInput';
import { Modal } from '../../components/primitives/Modal';
import { findChapter } from '../../data/calibrationProtocol';
import { calibrationChapters } from '../../data/calibrationProtocol';
import { fillTemplate, shipTemplateFor } from '../../data/shipTemplates';
import { useStore } from '../../store/rootStore';

export interface ShipComposerModalProps {
  open: boolean;
  onClose: () => void;
  /** Ship-queue item id being composed. `null` closes the modal. */
  itemId: string | null;
}

type Format = 'markdown' | 'tweet' | 'html';

/** Resolve an exercise label + chapter title from an exercise id. */
function resolveExercise(exerciseId: string) {
  for (const ch of calibrationChapters) {
    const ex = ch.exercises.find((e) => e.id === exerciseId);
    if (ex) return { label: ex.label, chapterTitle: ch.title };
  }
  return { label: exerciseId, chapterTitle: '' };
}

/**
 * Ship Composer — pre-fills a post draft for a queued exercise from a
 * `shipTemplates` template (CLAUDE.md mechanism #2).
 *
 * Three copy buttons (markdown / tweet / HTML). The operator pastes the
 * resulting post URL back to close the queue item via `markShipped`, which
 * also writes a `logged` Status Log entry.
 */
export function ShipComposerModal({ open, onClose, itemId }: ShipComposerModalProps) {
  const items = useStore((s) => s.shipQueue.items);
  const verdict = useStore((s) => s.calibration.report?.verdict);
  const markShipped = useStore((s) => s.markShipped);
  const appendLogEntry = useStore((s) => s.appendLogEntry);

  const item = items.find((it) => it.id === itemId);
  const [format, setFormat] = useState<Format>('markdown');
  const [postUrl, setPostUrl] = useState('');
  const [copied, setCopied] = useState<Format | null>(null);

  useEffect(() => {
    if (open) {
      setFormat('markdown');
      setPostUrl('');
      setCopied(null);
    }
  }, [open]);

  const drafts = useMemo(() => {
    if (!item) return null;
    const ex = resolveExercise(item.exerciseId);
    const ch = findChapter(item.chapterId);
    const tokens = {
      exercise: ex.label,
      chapter: (ch?.title ?? ex.chapterTitle).toUpperCase(),
      verdict: (verdict ?? 'PENDING').toUpperCase(),
    };
    const tpl = shipTemplateFor('calibration');
    return {
      markdown: fillTemplate(tpl.markdown, tokens),
      tweet: fillTemplate(tpl.tweet, tokens),
      html: fillTemplate(tpl.html, tokens),
    };
  }, [item, verdict]);

  if (!item || !drafts) return null;

  const copy = async (fmt: Format) => {
    try {
      await navigator.clipboard.writeText(drafts[fmt]);
      setCopied(fmt);
    } catch {
      setCopied(null);
    }
  };

  const onConfirmShipped = () => {
    markShipped(item.id, postUrl);
    appendLogEntry({
      type: 'logged',
      stage: 'CALIBRATION',
      date: new Date().toISOString().slice(0, 10),
      summary: `SHIPPED · ${resolveExercise(item.exerciseId).label}`,
      ...(postUrl.trim() ? { postUrl: postUrl.trim() } : {}),
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="SHIP COMPOSER" tone="cyan">
      <div className="flex flex-col gap-4">
        <p className="font-mono text-xs leading-5 text-ink-500">
          PRE-FILLED POST TEMPLATE. COPY IN MARKDOWN, TWEET, OR HTML. CONFIRM THE POSTED
          URL TO CLOSE THE QUEUE ITEM.
        </p>

        {/* format tabs */}
        <div className="flex gap-1" role="tablist" aria-label="Draft format">
          {(['markdown', 'tweet', 'html'] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              role="tab"
              aria-selected={format === fmt}
              onClick={() => setFormat(fmt)}
              style={{
                clipPath:
                  'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)',
              }}
              className={`px-3 py-[5px] font-mono text-[10px] uppercase tracking-hud-wide ${
                format === fmt
                  ? 'bg-void-3 text-neon-cyan-500 shadow-[inset_0_0_0_1px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)]'
                  : 'bg-void-3 text-ink-500 shadow-[inset_0_0_0_1px_#3A3A4E]'
              }`}
            >
              [ {fmt.toUpperCase()} ]
            </button>
          ))}
        </div>

        {/* draft preview */}
        <pre
          aria-label={`${format} draft`}
          style={{
            clipPath:
              'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
          }}
          className="max-h-[200px] overflow-auto whitespace-pre-wrap bg-void-3 px-4 py-3 font-mono text-xs leading-5 text-ink-100 shadow-[inset_0_0_0_1px_#3A3A4E]"
        >
          {drafts[format]}
        </pre>

        <div className="flex gap-3">
          <GlowButton variant="secondary" size="sm" onClick={() => copy(format)}>
            {copied === format ? '[ COPIED ]' : `[ COPY ${format.toUpperCase()} ]`}
          </GlowButton>
        </div>

        <div className="flex flex-col gap-[6px]">
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
            POSTED URL:
          </span>
          <TerminalInput
            aria-label="Posted URL"
            placeholder=" https://..."
            value={postUrl}
            onChange={(e) => setPostUrl(e.target.value)}
          />
        </div>

        <div className="flex justify-end gap-3">
          <GlowButton variant="ghost" onClick={onClose}>
            [ CLOSE ]
          </GlowButton>
          <GlowButton variant="primary" onClick={onConfirmShipped}>
            [ CONFIRM SHIPPED ]
          </GlowButton>
        </div>
      </div>
    </Modal>
  );
}
