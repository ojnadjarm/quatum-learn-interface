import { useState } from 'react';
import { GlowButton } from '../../components/hud/GlowButton';
import { TerminalInput } from '../../components/hud/TerminalInput';
import { Modal } from '../../components/primitives/Modal';
import { setupTasks } from '../../data/setupTasks';
import { SEAL_MIN_PARAGRAPH, isSealEvidence } from '../../lib/validate';
import type { SetupTaskState } from '../../types';

export interface SetupSealInput {
  paragraph: string;
  commit: string;
}

export interface SetupSealModalProps {
  open: boolean;
  onClose: () => void;
  /** Per-task completed state, for the evidence-summary readout. */
  tasks: Record<string, SetupTaskState>;
  /** Invoked with validated fields on a successful SEAL. */
  onSeal: (input: SetupSealInput) => void;
}

/** The specific unmet condition, or `''` when the gate is satisfied. */
function gateReason(commit: string, paragraph: string): string {
  const paraLen = paragraph.trim().length;
  const paraOk = paraLen >= SEAL_MIN_PARAGRAPH;
  const commitOk = commit.trim().length > 0;
  if (!commitOk && !paraOk)
    return 'EVIDENCE REQUIRED · PARAGRAPH ≥ 40 CHARS · COMMIT SHA OR URL';
  if (!commitOk) return 'EVIDENCE REQUIRED · COMMIT SHA OR POST URL';
  if (!paraOk)
    return `EVIDENCE REQUIRED · PARAGRAPH ≥ 40 CHARS (${paraLen}/${SEAL_MIN_PARAGRAPH})`;
  if (!isSealEvidence(commit)) return 'EVIDENCE REQUIRED · VALID COMMIT SHA OR URL';
  return '';
}

/**
 * SEAL SETUP modal — review evidence, capture commit/URL + paragraph, seal.
 *
 * The `[ SEAL & PROCEED ]` button is hard-disabled until the gate is met:
 * paragraph ≥ 40 trimmed chars AND a non-empty, valid commit SHA / post URL.
 * The magenta validation line states the specific unmet condition. Only when
 * fully valid does the button enable and receive the sole `pulse`.
 *
 * Do NOT weaken this gate (CLAUDE.md "Anti-click-and-leave: load-bearing").
 */
export function SetupSealModal({ open, onClose, tasks, onSeal }: SetupSealModalProps) {
  const [commit, setCommit] = useState('');
  const [paragraph, setParagraph] = useState('');

  const reason = gateReason(commit, paragraph);
  const valid = reason === '';

  const onCommitSeal = () => {
    if (!valid) return;
    onSeal({ paragraph, commit });
  };

  return (
    <Modal open={open} onClose={onClose} title="SEAL SETUP" tone="magenta">
      <div className="flex flex-col gap-4">
        <p className="font-mono text-xs leading-5 text-ink-500">
          REVIEW EVIDENCE FOR ALL 05 TASKS. ADD COMMIT SHA OR POST URL AND A PARAGRAPH.
          SEAL IS IRREVERSIBLE.
        </p>

        {/* Evidence summary */}
        <div
          style={{
            clipPath:
              'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
          }}
          className="flex flex-col gap-2 bg-void-3 px-[18px] py-[14px] shadow-[inset_0_0_0_1px_#3A3A4E]"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
            EVIDENCE LOGGED:
          </span>
          {setupTasks.map((t) => {
            const st = tasks[t.id];
            return (
              <div
                key={t.id}
                className="flex items-baseline gap-[10px] font-mono text-xs leading-[18px] text-ink-300"
              >
                <span className="shrink-0 font-medium uppercase tracking-hud text-neon-magenta-500">
                  {t.index}
                </span>
                <span>
                  {st?.status === 'deferred'
                    ? `${t.title} — DEFERRED${st.evidence ? ` · ${st.evidence}` : ''}`
                    : st
                      ? `${t.title} — ${st.evidence}`
                      : `${t.title} — NOT LOGGED`}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-[6px]">
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
            COMMIT SHA OR POST URL:
          </span>
          <TerminalInput
            aria-label="Commit SHA or post URL"
            placeholder=" a91f4dc · or · https://x.com/oscar/status/..."
            value={commit}
            onChange={(e) => setCommit(e.target.value)}
          />
        </div>

        <label className="flex flex-col gap-[6px]">
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
            PARAGRAPH (≥40 CHARS) FOR THE LOG:
          </span>
          <textarea
            aria-label="Setup seal paragraph"
            value={paragraph}
            onChange={(e) => setParagraph(e.target.value)}
            placeholder=" Setup is sealed. What I committed to · what I'm protecting · why this rhythm."
            spellCheck={false}
            style={{
              clipPath:
                'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
            }}
            className="min-h-[80px] resize-y bg-void-3 px-3 py-3 font-mono text-[13px] leading-5 text-ink-100 caret-neon-cyan-500 shadow-[inset_0_0_0_1px_#3A3A4E] outline-none placeholder:text-ink-700 focus:shadow-[inset_0_0_0_1px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)]"
          />
        </label>

        {/* Magenta validation line — the specific unmet condition */}
        {!valid ? (
          <p
            aria-live="polite"
            style={{
              clipPath:
                'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)',
            }}
            className="flex items-center gap-2 bg-void-2 px-[10px] py-[6px] font-mono text-[10px] font-medium uppercase tracking-hud-wide text-neon-magenta-500 shadow-[inset_0_0_0_1px_#FF2A6D,0_0_8px_rgba(255,42,109,0.30)]"
          >
            <span
              aria-hidden="true"
              className="h-[6px] w-[6px] bg-neon-magenta-500 shadow-glow-m-soft"
            />
            {reason}
          </p>
        ) : null}

        <div className="flex justify-end gap-3">
          <GlowButton variant="ghost" onClick={onClose}>
            [ CANCEL ]
          </GlowButton>
          <GlowButton
            variant="primary"
            disabled={!valid}
            pulse={valid}
            onClick={onCommitSeal}
          >
            [ SEAL &amp; PROCEED ]
          </GlowButton>
        </div>
      </div>
    </Modal>
  );
}
