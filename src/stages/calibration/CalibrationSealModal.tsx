import { useState } from 'react';
import { GlowButton } from '../../components/hud/GlowButton';
import { TerminalInput } from '../../components/hud/TerminalInput';
import { Modal } from '../../components/primitives/Modal';
import type { CalibrationReport } from '../../lib/derive';
import { sealGateReason } from '../../lib/validate';

export interface CalibrationSealInput {
  paragraph: string;
  commit: string;
}

export interface CalibrationSealModalProps {
  open: boolean;
  onClose: () => void;
  /** The generated report — for the evidence summary readout. */
  report: CalibrationReport;
  /** Invoked with validated fields on a successful SEAL. */
  onSeal: (input: CalibrationSealInput) => void;
}

/**
 * SEAL CALIBRATION modal — capture commit/URL + paragraph, seal the report.
 *
 * The `[ SEAL & UNLOCK P1 ]` button is hard-disabled until the gate is met:
 * paragraph >= 40 trimmed chars AND a valid commit SHA / post URL — the same
 * `sealGateReason` helper as the Setup SEAL gate. On SEAL the report is sealed,
 * a Status Log entry auto-writes, and `deriveStage` advances to `phase-1`.
 *
 * Do NOT weaken this gate (CLAUDE.md "Anti-click-and-leave: load-bearing").
 */
export function CalibrationSealModal({
  open,
  onClose,
  report,
  onSeal,
}: CalibrationSealModalProps) {
  const [commit, setCommit] = useState('');
  const [paragraph, setParagraph] = useState('');

  const reason = sealGateReason(commit, paragraph);
  const valid = reason === '';

  const onCommitSeal = () => {
    if (!valid) return;
    onSeal({ paragraph, commit });
  };

  return (
    <Modal open={open} onClose={onClose} title="SEAL CALIBRATION" tone="magenta">
      <div className="flex flex-col gap-4">
        <p className="font-mono text-xs leading-5 text-ink-500">
          SEAL WRITES THIS REPORT TO THE STATUS LOG AS A PERMANENT ARTIFACT AND UNLOCKS
          PHASE 1. PROOF REQUIRED: ONE COMMIT SHA OR POST URL, AND ONE PARAGRAPH. SEAL
          IS IRREVERSIBLE.
        </p>

        {/* report summary */}
        <div
          style={{
            clipPath:
              'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
          }}
          className="flex flex-col gap-1 bg-void-3 px-[18px] py-[14px] shadow-[inset_0_0_0_1px_#3A3A4E]"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
            REPORT SUMMARY:
          </span>
          <span className="font-mono text-xs uppercase tracking-hud text-ink-300">
            VERDICT {report.verdict} · TALLY CLEAN {report.tally.clean} · HOLD{' '}
            {report.tally.hold} · FAIL {report.tally.fail}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
            {report.chapters.length} CHAPTERS CATEGORIZED
          </span>
        </div>

        <div className="flex flex-col gap-[6px]">
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
            COMMIT SHA OR POST URL:
          </span>
          <TerminalInput
            aria-label="Commit SHA or post URL"
            placeholder=" 7f3a9c1 · or · https://x.com/oscar/status/..."
            value={commit}
            onChange={(e) => setCommit(e.target.value)}
          />
        </div>

        <label className="flex flex-col gap-[6px]">
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
            PARAGRAPH (≥40 CHARS) FOR THE LOG:
          </span>
          <textarea
            aria-label="Calibration seal paragraph"
            value={paragraph}
            onChange={(e) => setParagraph(e.target.value)}
            placeholder=" What surprised you? What's the priority? What does Phase 1 need to fix?"
            spellCheck={false}
            style={{
              clipPath:
                'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
            }}
            className="min-h-[80px] resize-y bg-void-3 px-3 py-3 font-mono text-[13px] leading-5 text-ink-100 caret-neon-cyan-500 shadow-[inset_0_0_0_1px_#3A3A4E] outline-none placeholder:text-ink-700 focus:shadow-[inset_0_0_0_1px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)]"
          />
        </label>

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

        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
            {'NEXT STAGE: PHASE 1 // LA MASTERY'}
          </span>
          <div className="flex gap-3">
            <GlowButton variant="ghost" onClick={onClose}>
              [ CANCEL ]
            </GlowButton>
            <GlowButton
              variant="primary"
              disabled={!valid}
              pulse={valid}
              onClick={onCommitSeal}
            >
              [ SEAL &amp; UNLOCK P1 ]
            </GlowButton>
          </div>
        </div>
      </div>
    </Modal>
  );
}
