import { useEffect, useState } from 'react';
import { GlowButton } from '../../components/hud/GlowButton';
import { Modal } from '../../components/primitives/Modal';

export interface SessionNoteOverlayProps {
  open: boolean;
  onClose: () => void;
  /** Exercise label for the modal title, e.g. `5.4`. */
  exerciseLabel: string;
  /** Current note text. */
  note: string;
  /** Whether the exercise is flagged `THIS CLICKED`. */
  clicked: boolean;
  /** Persist the note body. */
  onSaveNote: (text: string) => void;
  /** Toggle the `THIS CLICKED` ship-queue flag. */
  onToggleClicked: () => void;
}

/**
 * Note overlay — opened with `N` during a calibration session.
 *
 * Free-text note field plus the `▴ THIS CLICKED` ship-queue toggle (CLAUDE.md
 * mechanism #2). The toggle is also reachable inline via `S` / the
 * ExerciseCard chip; this overlay is the keyboard `N` surface for longer
 * notes. Dismissable — notes are non-destructive.
 */
export function SessionNoteOverlay({
  open,
  onClose,
  exerciseLabel,
  note,
  clicked,
  onSaveNote,
  onToggleClicked,
}: SessionNoteOverlayProps) {
  const [draft, setDraft] = useState(note);

  useEffect(() => {
    if (open) setDraft(note);
  }, [open, note]);

  const onCommit = () => {
    onSaveNote(draft);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`NOTE // EX ${exerciseLabel}`}
      tone="cyan"
    >
      <div className="flex flex-col gap-4">
        <p className="font-mono text-xs leading-5 text-ink-500">
          NOTES PERSIST WITH THE EXERCISE. FLAG `THIS CLICKED` TO QUEUE IT FOR SHIP.
        </p>
        <label className="flex flex-col gap-[6px]">
          <span className="font-mono text-[11px] uppercase tracking-hud-wide text-neon-cyan-500">
            {'> _NOTES'}
          </span>
          <textarea
            aria-label="Exercise note"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder=" Approach, definitions used, what tripped you up..."
            spellCheck={false}
            style={{
              clipPath:
                'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
            }}
            className="min-h-[100px] resize-y bg-void-3 px-3 py-3 font-mono text-[13px] leading-5 text-ink-100 caret-neon-cyan-500 shadow-[inset_0_0_0_1px_#3A3A4E] outline-none placeholder:text-ink-700 focus:shadow-[inset_0_0_0_1px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)]"
          />
        </label>

        <button
          type="button"
          aria-pressed={clicked}
          onClick={onToggleClicked}
          style={{
            clipPath:
              'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)',
          }}
          className={`inline-flex w-fit items-center gap-2 px-3 py-[6px] font-mono text-[11px] uppercase tracking-hud-wide transition-[background,box-shadow] duration-[120ms] ${
            clicked
              ? 'bg-[rgba(255,42,109,0.16)] text-neon-magenta-400 shadow-[inset_0_0_0_1px_#FF5A8C,0_0_8px_rgba(255,42,109,0.30)]'
              : 'text-neon-magenta-500 shadow-[inset_0_0_0_1px_#FF2A6D] hover:bg-[rgba(255,42,109,0.10)]'
          }`}
        >
          <span aria-hidden="true">▴</span>
          {clicked ? 'CLICKED · IN SHIP QUEUE' : 'THIS CLICKED'}
        </button>

        <div className="flex justify-end gap-3">
          <GlowButton variant="ghost" onClick={onClose}>
            [ CANCEL ]
          </GlowButton>
          <GlowButton variant="secondary" onClick={onCommit}>
            [ SAVE NOTE ]
          </GlowButton>
        </div>
      </div>
    </Modal>
  );
}
