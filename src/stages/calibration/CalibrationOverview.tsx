import { useNavigate } from 'react-router-dom';
import { StatusGlyph } from '../../components/glyphs/StatusGlyph';
import { GlowButton } from '../../components/hud/GlowButton';
import { Panel } from '../../components/hud/Panel';
import { SegmentedProgress } from '../../components/hud/SegmentedProgress';
import { StatusPill } from '../../components/hud/StatusPill';
import { type AxlerChapter, calibrationProtocol } from '../../data/calibrationProtocol';
import { formatFraction } from '../../lib/format';
import { useStore } from '../../store/rootStore';
import type { VerdictTag } from '../../types';
import { useCalibrationActions } from './useCalibrationActions';

/** Per-chapter tagged tally from store verdicts. */
function chapterTally(verdicts: Record<string, VerdictTag>, chapter: AxlerChapter) {
  let tagged = 0;
  for (const ex of chapter.exercises) if (verdicts[ex.id]) tagged += 1;
  return { tagged, total: chapter.exercises.length };
}

/**
 * Calibration overview — the 4-step protocol launchpad.
 *
 * Steps 1-2 are exercise speed-passes (each lists its Axler chapters with a
 * RUN button); steps 3-4 are binary cold-solve prompts. Mirrors PLAN.md's
 * Calibration-overview spec. Sealed-Setup is the prerequisite — `deriveStage`
 * gates this route to read-only when Setup is not yet sealed. The sole `pulse`
 * is on the next-actionable RUN button.
 */
export function CalibrationOverview() {
  const navigate = useNavigate();
  const { calibration, progress } = useCalibrationActions();
  const setupSealed = useStore((s) => Boolean(s.setup.sealed));
  const report = calibration.report;
  const reportSealed = Boolean(report?.sealed);

  const allChaptersDone = progress.chaptersComplete === progress.totalChapters;

  // First not-fully-tagged chapter — receives the pulsing RUN button.
  let nextChapterId: string | null = null;
  for (const step of calibrationProtocol) {
    for (const ch of step.chapters ?? []) {
      const t = chapterTally(calibration.verdicts[ch.id] ?? {}, ch);
      if (t.tagged < t.total) {
        nextChapterId = ch.id;
        break;
      }
    }
    if (nextChapterId) break;
  }

  return (
    <div className="flex flex-col gap-6">
      {/* header */}
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-void-5 pb-[18px]">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[32px] font-black uppercase leading-[38px] tracking-hud text-neon-cyan-500 [text-shadow:0_0_18px_rgba(5,217,232,0.30)]">
            CALIBRATION <span className="text-neon-magenta-500">{'//'}</span> PROTOCOL
          </h1>
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
            {setupSealed
              ? `RECOGNITION MAP · ${formatFraction(progress.tagged, progress.total)} EXERCISES TAGGED`
              : 'LOCKED · SEAL SETUP TO BEGIN CALIBRATION'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-neon-cyan-500">
            {formatFraction(progress.tagged, progress.total)} TAGGED
          </span>
          <SegmentedProgress
            total={progress.total}
            filled={progress.tagged}
            tone="cyan"
            label={`${progress.tagged} of ${progress.total} exercises tagged`}
          />
        </div>
      </header>

      {/* protocol steps */}
      {calibrationProtocol.map((step) => {
        const isBinary = !step.chapters;
        const outcome = calibration.binaryOutcomes[step.id as 'step-3' | 'step-4'];
        return (
          <Panel
            key={step.id}
            chamfer="md"
            tone="cyan"
            brackets
            noHover
            className="flex flex-col gap-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  style={{
                    clipPath:
                      'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)',
                  }}
                  className="px-[10px] py-1 font-display text-sm font-black tracking-[0.16em] text-neon-cyan-500 shadow-[inset_0_0_0_1px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)]"
                >
                  {`0${step.order}`}
                </span>
                <h2 className="font-display text-xl font-bold uppercase tracking-hud text-ink-100">
                  {step.title}
                </h2>
              </div>
              {isBinary ? (
                outcome ? (
                  <StatusPill variant="logged">
                    {'reproduced' in outcome
                      ? outcome.reproduced
                        ? 'SUCCESS'
                        : 'FAILED'
                      : outcome.solved
                        ? 'SUCCESS'
                        : 'FAILED'}
                  </StatusPill>
                ) : (
                  <StatusPill variant="open">PENDING</StatusPill>
                )
              ) : null}
            </div>

            <p className="max-w-[760px] font-mono text-xs leading-5 text-ink-500">
              {step.rationale}
            </p>

            {/* chapter rows for speed-pass steps */}
            {step.chapters ? (
              <div className="flex flex-col gap-2">
                {step.chapters.map((ch) => {
                  const t = chapterTally(calibration.verdicts[ch.id] ?? {}, ch);
                  const done = t.tagged === t.total;
                  return (
                    <div
                      key={ch.id}
                      style={{
                        clipPath:
                          'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
                      }}
                      className="flex flex-wrap items-center justify-between gap-3 bg-void-3 px-4 py-3 shadow-[inset_0_0_0_1px_#2A2A3A]"
                    >
                      <div className="flex items-center gap-3">
                        {done ? (
                          <StatusGlyph status="clean" size="sm" />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="inline-block h-4 w-4 text-center text-ink-700"
                          >
                            {'░'}
                          </span>
                        )}
                        <span className="font-mono text-[13px] uppercase tracking-hud text-ink-100">
                          CH {ch.number} · {ch.title}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-500">
                          {formatFraction(t.tagged, t.total)} TAGGED
                        </span>
                      </div>
                      <GlowButton
                        variant={done ? 'ghost' : 'secondary'}
                        size="sm"
                        disabled={!setupSealed}
                        pulse={setupSealed && ch.id === nextChapterId}
                        onClick={() => navigate(`/calibration/session/${ch.id}`)}
                      >
                        {done ? '[ RE-RUN ]' : '[ RUN ]'}
                      </GlowButton>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="font-mono text-[11px] uppercase tracking-hud text-ink-700">
                {step.binaryPrompt}
              </p>
            )}
          </Panel>
        );
      })}

      {/* report gate footer */}
      <div
        style={{
          clipPath:
            'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)',
        }}
        className="flex flex-wrap items-center justify-between gap-6 bg-void-1 px-7 py-[22px] shadow-panel-inset-cyan"
      >
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-neon-cyan-500">
            CALIBRATION REPORT <span className="text-neon-magenta-500">{'//'}</span>{' '}
            {reportSealed
              ? 'SEALED · PHASE 1 UNLOCKED'
              : allChaptersDone
                ? 'READY TO GENERATE'
                : `${formatFraction(progress.chaptersComplete, progress.totalChapters)} CHAPTERS COMPLETE`}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-hud text-ink-700">
            REPORT CATEGORIZES TAGS · SEAL WRITES TO LOG · UNLOCKS PHASE 1
          </span>
        </div>
        <GlowButton
          variant="secondary"
          size="lg"
          disabled={progress.tagged === 0}
          onClick={() => navigate('/calibration/report')}
        >
          {reportSealed ? '[ VIEW REPORT ]' : '[ OPEN REPORT ]'}
        </GlowButton>
      </div>
    </div>
  );
}
