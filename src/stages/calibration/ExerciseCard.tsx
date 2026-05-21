import { Suspense, useState } from 'react';
import { StatusGlyph } from '../../components/glyphs/StatusGlyph';
import { Kbd } from '../../components/hud/Kbd';
import { Panel } from '../../components/hud/Panel';
import { Tabs } from '../../components/primitives/Tabs';
import type { AxlerChapter, AxlerExercise } from '../../data/calibrationProtocol';
import { renderMath } from '../../lib/renderMath';
import type { VerdictTag } from '../../types';
import { resolveConceptViz } from '../../viz/conceptRegistry';

export interface ExerciseCardProps {
  chapter: AxlerChapter;
  exercise: AxlerExercise;
  /** 1-based index of this exercise within the chapter. */
  position: number;
  total: number;
  /** Current verdict tag for the exercise, if any. */
  tag: VerdictTag;
  /** Whether the exercise is flagged `THIS CLICKED` (queued to ship). */
  clicked: boolean;
  /** Toggle the `THIS CLICKED` ship-queue flag (keyboard S). */
  onToggleClicked: () => void;
  /** Undo the current tag (keyboard U). */
  onUndoTag: () => void;
  /** Counter that increments on each tag — fed to the glyph glitch trigger. */
  tagSeq: number;
}

const TAG_META: Record<'clean' | 'hold' | 'fail', { label: string; color: string }> = {
  clean: { label: 'CLEAN', color: 'text-status-clean-500' },
  hold: { label: 'HOLD', color: 'text-status-hold-500' },
  fail: { label: 'FAIL', color: 'text-status-fail-500' },
};

/**
 * The exercise centerpiece — KaTeX-rendered Axler prompt + notes block with
 * the `THIS CLICKED` ship-queue toggle + the tag-status readout strip.
 *
 * Mirrors the `.ex-panel` of `calibration-session.html` including the Round
 * 0.4 tag-undo readout (`▸ TAGGED · ⬢ <STATE> [U] UNDO`). The hero
 * visualization (a `[ CONCEPT ]` tab) is a Phase E concern — only the
 * `[ EXERCISE ]` view ships now (Phase D constraint).
 */
export function ExerciseCard({
  chapter,
  exercise,
  position,
  total,
  tag,
  clicked,
  onToggleClicked,
  onUndoTag,
  tagSeq,
}: ExerciseCardProps) {
  const [view, setView] = useState<'exercise' | 'concept'>('exercise');
  const ConceptViz = resolveConceptViz(chapter.heroVizId);

  return (
    <Panel chamfer="md" tone="cyan" brackets noHover className="px-[26px] py-[22px]">
      {/* EXERCISE / CONCEPT tabs */}
      <Tabs
        items={[
          { id: 'exercise', label: 'EXERCISE' },
          { id: 'concept', label: 'CONCEPT' },
        ]}
        value={view}
        onChange={(id) => setView(id as 'exercise' | 'concept')}
        rightSlot={`AXLER 4E · CH ${chapter.number}`}
      />

      {view === 'concept' ? (
        <div className="mt-4">
          {ConceptViz ? (
            <Suspense
              fallback={
                <p className="font-mono text-xs uppercase tracking-hud text-neon-cyan-500">
                  {`FETCHING VIZ // ${chapter.heroVizId.toUpperCase()}`}
                </p>
              }
            >
              <ConceptViz />
            </Suspense>
          ) : (
            <p className="font-mono text-xs uppercase tracking-hud text-ink-500">
              {`NO CONCEPT VIZ // ${chapter.heroVizId}`}
            </p>
          )}
        </div>
      ) : (
        <ExerciseBody
          chapter={chapter}
          exercise={exercise}
          position={position}
          total={total}
          tag={tag}
          clicked={clicked}
          onToggleClicked={onToggleClicked}
          onUndoTag={onUndoTag}
          tagSeq={tagSeq}
        />
      )}
    </Panel>
  );
}

/** The KaTeX-prompt + notes + tag-readout view (the original EXERCISE tab). */
function ExerciseBody({
  chapter,
  exercise,
  position,
  total,
  tag,
  clicked,
  onToggleClicked,
  onUndoTag,
  tagSeq,
}: ExerciseCardProps) {
  return (
    <div className="mt-4">
      {/* head */}
      <div className="mb-[14px] flex items-center justify-between gap-3">
        <div className="flex items-center gap-[14px]">
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-neon-cyan-500">
            EXERCISE {exercise.label}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-500">
            {position} OF {total}
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
          {'SRC // AXLER 4E · CH '}
          {chapter.number}
        </span>
      </div>

      {/* prompt */}
      <div
        style={{
          clipPath:
            'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)',
        }}
        className="bg-void-3 px-[18px] py-4 text-[15px] leading-[26px] text-ink-100 shadow-[inset_0_0_0_1px_#3A3A4E]"
      >
        {renderMath(exercise.prompt)}
      </div>

      {/* notes + THIS CLICKED */}
      <div
        style={{
          clipPath:
            'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
        }}
        className="mt-[14px] bg-void-1 px-4 py-3 shadow-[inset_0_0_0_1px_#2A2A3A]"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-hud text-neon-cyan-500">
            {'> _NOTES'}
          </span>
          <button
            type="button"
            aria-pressed={clicked}
            onClick={onToggleClicked}
            style={{
              clipPath:
                'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)',
            }}
            className={`inline-flex items-center gap-[6px] px-[10px] py-1 font-mono text-[10px] uppercase tracking-hud-wide transition-[background,box-shadow] duration-[120ms] ${
              clicked
                ? 'bg-[rgba(255,42,109,0.16)] text-neon-magenta-400 shadow-[inset_0_0_0_1px_#FF5A8C,0_0_8px_rgba(255,42,109,0.30)]'
                : 'text-neon-magenta-500 shadow-[inset_0_0_0_1px_#FF2A6D] hover:bg-[rgba(255,42,109,0.10)]'
            }`}
          >
            <span aria-hidden="true">▴</span>
            <span>{clicked ? 'CLICKED · QUEUED' : 'THIS CLICKED'}</span>
          </button>
        </div>
        <p className="mt-2 font-mono text-xs leading-5 text-ink-500">
          {clicked
            ? 'THIS CLICKED. NOTED. CLICK = GREEN LIGHT, NOT FINISH. SHIP IT BEFORE YOU CLOSE IT.'
            : `CONCEPT: ${chapter.concept.toUpperCase()}`}
        </p>
      </div>

      {/* tag-status readout strip — anti-mis-press (Round 0.4) */}
      {tag === 'clean' || tag === 'hold' || tag === 'fail' ? (
        <div
          // biome-ignore lint/a11y/useSemanticElements: <output> would override the HUD strip chrome.
          role="status"
          aria-live="polite"
          style={{
            clipPath:
              'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)',
          }}
          className="mt-[10px] flex items-center justify-between gap-3 bg-void-1 px-[14px] py-2 font-mono text-[11px] uppercase tracking-hud shadow-[inset_0_0_0_1px_#2A2A3A]"
        >
          <span className="inline-flex items-center gap-2 text-ink-300">
            <span aria-hidden="true" className="text-neon-cyan-500">
              ▸
            </span>
            <span>TAGGED</span>
            <span className="text-neon-cyan-500">·</span>
            <span
              className={`inline-flex items-center gap-[6px] ${TAG_META[tag].color}`}
            >
              <StatusGlyph status={tag} size="sm" glitchKey={tagSeq} />
              {TAG_META[tag].label}
            </span>
          </span>
          <button
            type="button"
            onClick={onUndoTag}
            aria-label="Undo last tag (keyboard U)"
            className="inline-flex items-center gap-[6px] font-mono text-[10px] uppercase tracking-hud-wide text-ink-300 transition-colors hover:text-ink-100"
          >
            <Kbd tone="magenta">U</Kbd>
            <span>UNDO</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
