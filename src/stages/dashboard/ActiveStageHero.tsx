import { useNavigate } from 'react-router-dom';
import { GlowButton } from '../../components/hud/GlowButton';
import { Panel } from '../../components/hud/Panel';
import { SegmentedProgress } from '../../components/hud/SegmentedProgress';
import { StatusPill } from '../../components/hud/StatusPill';
import { calibrationChapters } from '../../data/calibrationProtocol';
import {
  deriveCalibrationProgress,
  deriveSetupProgress,
  deriveStage,
} from '../../lib/derive';
import { isInterleaveDue } from '../../lib/sessionCounter';
import { useStore } from '../../store/rootStore';

/**
 * ActiveStageHero — the Dashboard's single primary action.
 *
 * Shows the current stage + the next action, and owns the sole `pulse` on the
 * RUN button. Every 6th closed session (`isInterleaveDue`) it swaps to an
 * Interleaved Review card per CLAUDE.md mechanism #3. When no intention is set
 * the RUN button is disabled and the IF/THEN card carries the pulse instead.
 */
export function ActiveStageHero() {
  const navigate = useNavigate();
  const setup = useStore((s) => s.setup);
  const calibration = useStore((s) => s.calibration);
  const intention = useStore((s) => s.intention.current);
  const deferInterleave = useStore((s) => s.deferInterleave);

  const stage = deriveStage({ setup, calibration });
  const hasIntention = Boolean(intention);
  const interleaveDue =
    stage === 'calibration' && isInterleaveDue(calibration.closedSessionCount);

  // --- Interleaved Review swap (mechanism #3) ---------------------------
  if (interleaveDue) {
    const target = calibrationChapters[0];
    return (
      <Panel
        chamfer="lg"
        tone="magenta"
        brackets
        noHover
        className="flex flex-col gap-4"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-hud text-neon-magenta-500">
              INTERLEAVED REVIEW
            </p>
            <h1 className="mt-1 font-display text-[32px] font-black uppercase leading-[36px] tracking-hud text-ink-100">
              MIXED REVIEW
            </h1>
            <p className="mt-1 font-mono text-xs uppercase tracking-hud text-ink-500">
              30 MIN · RE-TAG WITHOUT NOTES · MIXED CHAPTERS
            </p>
          </div>
          <StatusPill variant="logged">
            OWED · {calibration.interleaveDeferrals}
          </StatusPill>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-hud text-ink-700">
          {calibration.closedSessionCount} SESSIONS CLOSED · INTERLEAVE TRIGGERED
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <GlowButton
            variant="primary"
            size="lg"
            pulse={hasIntention}
            disabled={!hasIntention}
            onClick={() => navigate(`/calibration/session/${target.id}`)}
          >
            ▶ RUN REVIEW
          </GlowButton>
          <GlowButton variant="ghost" onClick={() => deferInterleave()}>
            [ DEFER ]
          </GlowButton>
        </div>
        {calibration.interleaveDeferrals >= 2 ? (
          <p className="font-mono text-[10px] uppercase tracking-hud-wide text-neon-magenta-500">
            INTERLEAVE OWED · {calibration.interleaveDeferrals} DEFERRED
          </p>
        ) : null}
      </Panel>
    );
  }

  // --- Setup stage ------------------------------------------------------
  if (stage === 'setup') {
    const progress = deriveSetupProgress(setup);
    return (
      <Panel chamfer="lg" tone="cyan" brackets noHover className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-hud text-neon-cyan-500">
              ACTIVE STAGE
            </p>
            <h1 className="mt-1 font-display text-[32px] font-black uppercase leading-[36px] tracking-hud text-ink-100">
              SETUP
            </h1>
            <p className="mt-1 font-mono text-xs uppercase tracking-hud text-ink-500">
              PHASE 00 · ADMIN BOOTSTRAP · 05 TASKS
            </p>
          </div>
          <StatusPill variant="locked">CALIBRATION LOCKED</StatusPill>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-hud">
            <span className="text-ink-500">SETUP PROGRESS</span>
            <span className="text-ink-100">
              {String(progress.done).padStart(2, '0')}/
              {String(progress.total).padStart(2, '0')} LOGGED
            </span>
          </div>
          <SegmentedProgress
            total={progress.total}
            filled={progress.done}
            tone="cyan"
            label={`${progress.done} of ${progress.total} setup tasks logged`}
          />
        </div>
        <GlowButton
          variant="primary"
          size="lg"
          pulse={hasIntention}
          disabled={!hasIntention}
          onClick={() => navigate('/setup')}
        >
          ▶ OPEN SETUP
        </GlowButton>
      </Panel>
    );
  }

  // --- Calibration / Phase 1 stage --------------------------------------
  const progress = deriveCalibrationProgress(calibration);
  const reportSealed = Boolean(calibration.report?.sealed);
  // Next not-fully-tagged chapter for the RUN target.
  const nextChapter =
    calibrationChapters.find((ch) => {
      const v = calibration.verdicts[ch.id] ?? {};
      return ch.exercises.some((e) => !v[e.id]);
    }) ?? calibrationChapters[0];

  return (
    <Panel chamfer="lg" tone="cyan" brackets noHover className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-hud text-neon-cyan-500">
            ACTIVE STAGE
          </p>
          <h1 className="mt-1 font-display text-[32px] font-black uppercase leading-[36px] tracking-hud text-ink-100">
            {reportSealed ? 'PHASE 1' : 'CALIBRATION'}
          </h1>
          <p className="mt-1 font-mono text-xs uppercase tracking-hud text-ink-500">
            {reportSealed
              ? 'LA MASTERY · LOCKED PENDING APPROVAL'
              : `AXLER · CH ${nextChapter.number} // ${nextChapter.title}`}
          </p>
        </div>
        <StatusPill variant={reportSealed ? 'logged' : 'open'}>
          {reportSealed
            ? 'CALIBRATION SEALED'
            : `${progress.chaptersComplete}/${progress.totalChapters} CHAPTERS`}
        </StatusPill>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-hud">
          <span className="text-ink-500">CALIBRATION PROGRESS</span>
          <span className="text-ink-100">
            {progress.tagged}/{progress.total} TAGGED
          </span>
        </div>
        <SegmentedProgress
          total={progress.total}
          filled={progress.tagged}
          tone="cyan"
          label={`${progress.tagged} of ${progress.total} exercises tagged`}
        />
      </div>
      <GlowButton
        variant="primary"
        size="lg"
        pulse={hasIntention}
        disabled={!hasIntention}
        onClick={() =>
          navigate(
            reportSealed
              ? '/calibration/report'
              : `/calibration/session/${nextChapter.id}`,
          )
        }
      >
        {reportSealed ? '▶ VIEW REPORT' : '▶ RUN'}
      </GlowButton>
    </Panel>
  );
}
