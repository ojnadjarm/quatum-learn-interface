import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlowButton } from '../../components/hud/GlowButton';
import { Kbd } from '../../components/hud/Kbd';
import { Panel } from '../../components/hud/Panel';
import { SegmentedProgress } from '../../components/hud/SegmentedProgress';
import { Modal } from '../../components/primitives/Modal';
import { findChapter } from '../../data/calibrationProtocol';
import { useKeyboardShortcut } from '../../hooks/useKeyboardShortcut';
import { useTimer } from '../../hooks/useTimer';
import { useStore } from '../../store/rootStore';
import type { VerdictTag } from '../../types';
import { ExerciseCard } from './ExerciseCard';
import { SessionNoteOverlay } from './SessionNoteOverlay';
import { SessionTimer } from './SessionTimer';
import { StatusButtons } from './StatusButtons';
import { useCalibrationActions } from './useCalibrationActions';

export interface CalibrationSessionProps {
  /** Chapter id from the route param, e.g. `ch-5`. */
  chapterId: string;
}

/** 90-min timebox is the calibration default (PLAN.md). */
const TIMEBOX_MIN = 90;

/**
 * The keyboard-first calibration study screen.
 *
 * Mirrors `calibration-session.html` incl. all Round 0.4 fixes: KaTeX prompt,
 * `1`/`2`/`3` tagging + `U` undo + the tag-readout strip, `S`-bound
 * `THIS CLICKED` ship-queue toggle, `N` note overlay, `P` pause, `?` help,
 * `F` FX toggle (cheats-footer chip), and a non-dismissable exit modal where
 * `Esc` -> STAY. The session timer persists to `qmp:v1` so a mid-session
 * reload resumes the same exercise + remaining time.
 */
export function CalibrationSession({ chapterId }: CalibrationSessionProps) {
  const navigate = useNavigate();
  const chapter = findChapter(chapterId);
  const {
    calibration,
    tagExercise,
    untagExercise,
    setExerciseNote,
    toggleExerciseClicked,
    startSession,
    updateSession,
    closeSession,
    enqueueShip,
    dequeueShip,
  } = useCalibrationActions();
  const toggleScanlines = useStore((s) => s.toggleScanlines);
  const scanlinesEnabled = useStore((s) => s.settings.scanlinesEnabled);

  const session = calibration.sessionState;
  const [exitOpen, setExitOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  // Increments on each tag — drives the status-glyph glitch-in.
  const [tagSeq, setTagSeq] = useState(0);

  // Begin a session for this chapter when none is active or it is a different
  // chapter. PLAN.md "Open items" #1: a stale session resets cold.
  useEffect(() => {
    if (!chapter) return;
    if (!session || session.chapterId !== chapterId) {
      startSession(chapterId, TIMEBOX_MIN);
    }
  }, [chapter, chapterId, session, startSession]);

  const running = Boolean(session) && !session?.paused && !exitOpen;

  const remainingMs = useTimer({
    initialMs: session?.timerRemainingMs ?? TIMEBOX_MIN * 60_000,
    running,
    onTick: (ms) => updateSession({ timerRemainingMs: ms }),
  });

  const idx = session?.chapterId === chapterId ? session.currentExerciseIdx : 0;
  const exercise = chapter?.exercises[idx];
  const verdicts = chapter ? (calibration.verdicts[chapter.id] ?? {}) : {};
  const tag: VerdictTag = exercise ? (verdicts[exercise.id] ?? null) : null;
  const note = exercise ? (calibration.notes[exercise.id]?.text ?? '') : '';
  const clicked = exercise ? (calibration.notes[exercise.id]?.clicked ?? false) : false;

  const tallies = useMemo(() => {
    let clean = 0;
    let hold = 0;
    let fail = 0;
    let tagged = 0;
    if (chapter) {
      for (const ex of chapter.exercises) {
        const v = verdicts[ex.id];
        if (v === 'clean') clean += 1;
        else if (v === 'hold') hold += 1;
        else if (v === 'fail') fail += 1;
        if (v) tagged += 1;
      }
    }
    return { clean, hold, fail, tagged };
  }, [chapter, verdicts]);

  const goTo = useCallback(
    (next: number) => {
      if (!chapter) return;
      const clamped = Math.max(0, Math.min(next, chapter.exercises.length - 1));
      updateSession({ currentExerciseIdx: clamped });
    },
    [chapter, updateSession],
  );

  const handleTag = useCallback(
    (t: 'clean' | 'hold' | 'fail') => {
      if (!chapter || !exercise) return;
      tagExercise(chapter.id, exercise.id, t);
      setTagSeq((n) => n + 1);
      // Advance after tagging (mockup: tag then advance).
      if (idx < chapter.exercises.length - 1) goTo(idx + 1);
    },
    [chapter, exercise, idx, tagExercise, goTo],
  );

  const handleUndo = useCallback(() => {
    if (!chapter || !exercise) return;
    untagExercise(chapter.id, exercise.id);
  }, [chapter, exercise, untagExercise]);

  const handleToggleClicked = useCallback(() => {
    if (!chapter || !exercise) return;
    const nowClicked = toggleExerciseClicked(exercise.id);
    if (nowClicked) enqueueShip(exercise.id, chapter.id);
    else dequeueShip(exercise.id);
  }, [chapter, exercise, toggleExerciseClicked, enqueueShip, dequeueShip]);

  const togglePause = useCallback(() => {
    if (session) updateSession({ paused: !session.paused });
  }, [session, updateSession]);

  // Unified keyboard map — suspended while any modal owns the keyboard.
  const keyMap = useMemo(
    () => ({
      '1': () => handleTag('clean'),
      '2': () => handleTag('hold'),
      '3': () => handleTag('fail'),
      u: handleUndo,
      s: handleToggleClicked,
      n: () => setNoteOpen(true),
      p: togglePause,
      f: () => toggleScanlines(),
      '?': () => setHelpOpen(true),
      arrowleft: () => goTo(idx - 1),
      arrowright: () => goTo(idx + 1),
      escape: () => setExitOpen(true),
    }),
    [
      handleTag,
      handleUndo,
      handleToggleClicked,
      togglePause,
      toggleScanlines,
      goTo,
      idx,
    ],
  );

  useKeyboardShortcut(keyMap, !exitOpen && !noteOpen && !helpOpen);

  // Exit modal is non-dismissable; Esc maps to STAY (the safe default —
  // Round 0.4). Bound here because the Modal's own Esc handler is disabled.
  useEffect(() => {
    if (!exitOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setExitOpen(false);
      }
    };
    document.addEventListener('keydown', onEsc, true);
    return () => document.removeEventListener('keydown', onEsc, true);
  }, [exitOpen]);

  const onExit = () => {
    closeSession();
    setExitOpen(false);
    navigate('/calibration');
  };

  if (!chapter || !exercise) {
    return (
      <Panel chamfer="md" brackets noHover>
        <p className="font-mono text-sm text-status-fail-500">
          {'FAULT // CHAPTER '}
          {chapterId}
          {' NOT FOUND'}
        </p>
        <GlowButton
          variant="ghost"
          className="mt-4"
          onClick={() => navigate('/calibration')}
        >
          [ BACK TO OVERVIEW ]
        </GlowButton>
      </Panel>
    );
  }

  const total = chapter.exercises.length;

  return (
    <div className="flex flex-col gap-[18px]">
      {/* meta strip */}
      <Panel chamfer="sm" tone="cyan" brackets noHover className="px-[18px] py-[14px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-display text-base font-bold uppercase tracking-hud text-ink-100">
              AXLER <span className="text-neon-cyan-500">·</span> CH {chapter.number}{' '}
              <span className="text-neon-cyan-500">·</span> {chapter.title}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-500">
              EXERCISE {idx + 1} OF {total}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <SessionTimer
              remainingMs={remainingMs}
              timeboxMs={TIMEBOX_MIN * 60_000}
              paused={session?.paused ?? false}
            />
            <div className="flex flex-col items-end gap-1">
              <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-500">
                {tallies.tagged}/{total} TAGGED
              </span>
              <SegmentedProgress
                total={total}
                filled={tallies.tagged}
                tone="cyan"
                label={`${tallies.tagged} of ${total} exercises tagged`}
              />
            </div>
          </div>
        </div>
      </Panel>

      {/* tally readout */}
      <div className="flex items-center gap-[14px] font-mono text-[11px] uppercase tracking-hud text-ink-300">
        <span className="text-status-clean-500">
          CLEAN {String(tallies.clean).padStart(2, '0')}
        </span>
        <span className="text-ink-700">·</span>
        <span className="text-status-hold-500">
          HOLD {String(tallies.hold).padStart(2, '0')}
        </span>
        <span className="text-ink-700">·</span>
        <span className="text-status-fail-500">
          FAIL {String(tallies.fail).padStart(2, '0')}
        </span>
      </div>

      {/* exercise centerpiece */}
      <ExerciseCard
        chapter={chapter}
        exercise={exercise}
        position={idx + 1}
        total={total}
        tag={tag}
        clicked={clicked}
        onToggleClicked={handleToggleClicked}
        onUndoTag={handleUndo}
        tagSeq={tagSeq}
      />

      {/* status buttons */}
      <StatusButtons current={tag} onTag={handleTag} tagSeq={tagSeq} />

      {/* nav strip */}
      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <GlowButton
          variant="ghost"
          size="sm"
          disabled={idx === 0}
          onClick={() => goTo(idx - 1)}
        >
          <Kbd tone="cyan">←</Kbd>
          <span>PREV</span>
        </GlowButton>
        <span className="text-center font-mono text-xs tracking-hud text-ink-100">
          EX {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <div className="justify-self-end">
          <GlowButton
            variant="ghost"
            size="sm"
            disabled={idx === total - 1}
            onClick={() => goTo(idx + 1)}
          >
            <span>NEXT</span>
            <Kbd tone="cyan">→</Kbd>
          </GlowButton>
        </div>
      </div>

      {/* keyboard cheats footer — the F chip toggles scanlines (Round 0.4) */}
      <div
        style={{
          clipPath:
            'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)',
        }}
        className="flex flex-wrap items-center gap-x-[14px] gap-y-2 bg-void-1 px-[14px] py-[10px] font-mono text-[10px] uppercase tracking-hud text-ink-500 shadow-[inset_0_0_0_1px_#2A2A3A]"
      >
        <span className="inline-flex items-center gap-[6px]">
          <Kbd tone="cyan">1</Kbd>
          <Kbd tone="yellow">2</Kbd>
          <Kbd tone="magenta">3</Kbd>
          <span>TAG</span>
        </span>
        <span className="text-void-5">·</span>
        <span className="inline-flex items-center gap-[6px]">
          <Kbd tone="magenta">U</Kbd>
          <span>UNDO</span>
        </span>
        <span className="text-void-5">·</span>
        <span className="inline-flex items-center gap-[6px]">
          <Kbd tone="magenta">S</Kbd>
          <span>CLICKED</span>
        </span>
        <span className="text-void-5">·</span>
        <span className="inline-flex items-center gap-[6px]">
          <Kbd tone="cyan">N</Kbd>
          <span>NOTE</span>
        </span>
        <span className="text-void-5">·</span>
        <span className="inline-flex items-center gap-[6px]">
          <Kbd>P</Kbd>
          <span>PAUSE</span>
        </span>
        <span className="text-void-5">·</span>
        <span className="inline-flex items-center gap-[6px]">
          <Kbd tone="cyan">←</Kbd>
          <Kbd tone="cyan">→</Kbd>
          <span>NAV</span>
        </span>
        <span className="text-void-5">·</span>
        <span className="inline-flex items-center gap-[6px]">
          <Kbd tone="magenta">Esc</Kbd>
          <span>EXIT</span>
        </span>
        <span className="text-void-5">·</span>
        <span className="inline-flex items-center gap-[6px]">
          <Kbd>?</Kbd>
          <span>HELP</span>
        </span>
        <span className="text-void-5">·</span>
        <button
          type="button"
          onClick={() => toggleScanlines()}
          aria-pressed={scanlinesEnabled}
          aria-label="Toggle scanline FX (keyboard F)"
          className="inline-flex items-center gap-[6px] uppercase tracking-hud text-ink-500 hover:text-ink-100"
        >
          <Kbd tone="cyan">F</Kbd>
          <span>
            {'FX // SCANLINES '}
            <span className={scanlinesEnabled ? 'text-neon-cyan-400' : 'text-ink-700'}>
              [{scanlinesEnabled ? 'ON' : 'OFF'}]
            </span>
          </span>
        </button>
      </div>

      {/* note overlay */}
      <SessionNoteOverlay
        open={noteOpen}
        onClose={() => setNoteOpen(false)}
        exerciseLabel={exercise.label}
        note={note}
        clicked={clicked}
        onSaveNote={(text) => setExerciseNote(exercise.id, text)}
        onToggleClicked={handleToggleClicked}
      />

      {/* help overlay */}
      <Modal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="SESSION // KEYBOARD"
        tone="cyan"
      >
        <ul className="flex flex-col gap-2 font-mono text-xs uppercase tracking-hud text-ink-300">
          <li>1 / 2 / 3 — TAG CLEAN / HOLD / FAIL · ADVANCE</li>
          <li>U — UNDO THE CURRENT EXERCISE TAG</li>
          <li>S — THIS CLICKED · ADD TO SHIP QUEUE</li>
          <li>N — OPEN THE NOTE OVERLAY</li>
          <li>P — PAUSE / RESUME THE TIMER</li>
          <li>
            {'←'} / {'→'} — PREV / NEXT EXERCISE
          </li>
          <li>F — TOGGLE SCANLINE FX</li>
          <li>ESC — EXIT SESSION (CONFIRM)</li>
        </ul>
      </Modal>

      {/* exit modal — non-dismissable; Esc -> STAY (Round 0.4) */}
      <Modal
        open={exitOpen}
        onClose={() => setExitOpen(false)}
        title="EXIT SESSION?"
        tone="magenta"
        dismissable={false}
      >
        <div className="flex flex-col gap-4">
          <p className="font-mono text-xs leading-5 text-ink-300">
            TALLY AND TIMER PERSIST. THE SESSION RESUMES FROM THE OVERVIEW.
          </p>
          <div className="flex justify-end gap-3">
            <GlowButton variant="secondary" onClick={() => setExitOpen(false)}>
              [ STAY ]
            </GlowButton>
            <GlowButton variant="destructive" onClick={onExit}>
              [ EXIT ]
            </GlowButton>
          </div>
        </div>
      </Modal>
    </div>
  );
}
