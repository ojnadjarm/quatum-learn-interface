import { Suspense, lazy, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusGlyph } from '../../components/glyphs/StatusGlyph';
import { GlowButton } from '../../components/hud/GlowButton';
import { Panel } from '../../components/hud/Panel';
import { StatusPill } from '../../components/hud/StatusPill';
import { type CalibrationReport as Report, deriveReport } from '../../lib/derive';
import {
  type CalibrationSealInput,
  CalibrationSealModal,
} from './CalibrationSealModal';
import { useCalibrationActions } from './useCalibrationActions';

/** Treatment label per bucket. */
const TREATMENT_LABEL = {
  light: 'LIGHT PASS · 02 SESSIONS',
  full: 'FULL PASS · 04 SESSIONS',
  deep: 'DEEP PASS · 06 SESSIONS',
} as const;

const STATUS_GLYPH = { solid: 'clean', rusted: 'hold', gap: 'fail' } as const;
const STATUS_COLOR = {
  solid: 'text-status-clean-500',
  rusted: 'text-status-hold-500',
  gap: 'text-status-fail-500',
} as const;

/** Plotly heatmap is lazy — plotly's chunk only loads when the Report renders. */
const CalibrationHeatmap = lazy(() => import('../../viz/plots/CalibrationHeatmap'));

/**
 * Calibration Report — auto-categorized treatment table, verdict panel, a CSS
 * heatmap, and the SEAL gate.
 *
 * `deriveReport` categorizes tagged exercises into Solid / Rusted / Gap buckets
 * and an overall verdict. On SEAL: `calibration.report.sealed` is set, a
 * `sealed` Status Log entry auto-writes, and `deriveStage` advances to
 * `phase-1`. The CSS grid heatmap is a Phase-E upgrade target (PLAN's full
 * Plotly `CalibrationHeatmap`).
 */
export function CalibrationReport() {
  const navigate = useNavigate();
  const { calibration, setReport, sealReport, appendLogEntry } =
    useCalibrationActions();
  const [sealModalOpen, setSealModalOpen] = useState(false);

  // Recompute the report from the current verdicts only — NOT the whole
  // calibration slice, so persisting `report` does not re-trigger the memo.
  const derived = useMemo<Report | null>(
    () => deriveReport(calibration.verdicts),
    [calibration.verdicts],
  );
  const sealed = calibration.report?.sealed;

  const onSeal = ({ paragraph, commit }: CalibrationSealInput) => {
    if (!derived) return;
    // Persist the report shape, then seal it (same store, sequential set).
    setReport({
      generatedAt: derived.generatedAt,
      chapters: derived.chapters.map((c) => ({
        id: c.id,
        status: c.status,
        cleanPct: c.cleanPct,
        treatment: c.treatment,
      })),
      verdict: derived.verdict,
    });
    sealReport({ paragraph, commit });
    appendLogEntry({
      type: 'sealed',
      stage: 'CALIBRATION',
      date: new Date().toISOString().slice(0, 10),
      summary: `CALIBRATION SEALED · VERDICT ${derived?.verdict.toUpperCase() ?? 'MIXED'} · PHASE 1 UNLOCKED`,
      paragraph: paragraph.trim(),
      commit: commit.trim(),
    });
    setSealModalOpen(false);
  };

  if (!derived) {
    return (
      <Panel chamfer="md" tone="cyan" brackets noHover>
        <h1 className="font-display text-2xl font-bold uppercase tracking-hud text-neon-cyan-500">
          CALIBRATION REPORT
        </h1>
        <p className="mt-4 font-mono text-sm leading-6 text-ink-500">
          {'NO DATA // TAG AT LEAST ONE EXERCISE TO GENERATE THE REPORT.'}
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

  const isSealed = Boolean(sealed);

  return (
    <div className="flex flex-col gap-5">
      {/* header */}
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-void-5 pb-[18px]">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[30px] font-black uppercase leading-[36px] tracking-hud text-neon-cyan-500 [text-shadow:0_0_18px_rgba(5,217,232,0.30)]">
            CALIBRATION REPORT <span className="text-neon-magenta-500">{'//'}</span>{' '}
            {isSealed ? 'SEALED' : 'DRAFT'}
          </h1>
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
            {isSealed
              ? `SEALED ${sealed?.at.slice(0, 10)} · PHASE 1 UNLOCKED`
              : 'SEAL REQUIRED TO UNLOCK PHASE 1'}
          </span>
        </div>
        <StatusPill variant={isSealed ? 'logged' : 'open'}>
          {isSealed ? 'SEALED' : 'SEAL REQUIRED'}
        </StatusPill>
      </header>

      {/* verdict + treatment table */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[280px_1fr]">
        {/* verdict */}
        <Panel chamfer="md" tone="cyan" brackets noHover>
          <p className="font-mono text-[11px] font-medium uppercase tracking-hud text-neon-cyan-500">
            VERDICT
          </p>
          <h2 className="my-2 font-display text-[44px] font-black uppercase leading-[48px] tracking-hud text-ink-100">
            {derived.verdict}
          </h2>
          <hr className="my-3 h-px border-0 bg-void-5" />
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-hud">
            <span className="text-ink-500">TALLY</span>
            <span className="text-ink-100">
              CLEAN {derived.tally.clean} · HOLD {derived.tally.hold} · FAIL{' '}
              {derived.tally.fail}
            </span>
          </div>
        </Panel>

        {/* treatment table */}
        <Panel chamfer="md" brackets noHover>
          <div className="mb-[14px] flex items-center justify-between">
            <h3 className="font-display text-lg font-bold uppercase tracking-hud text-ink-100">
              PHASE 1 TREATMENT PLAN
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-500">
              {derived.chapters.length} CHAPTERS
            </span>
          </div>
          <ul
            className="flex flex-col gap-2"
            aria-label="Phase 1 treatment plan by chapter"
          >
            {derived.chapters.map((c) => (
              <li
                key={c.id}
                style={{
                  clipPath:
                    'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
                }}
                className={`grid grid-cols-[64px_1fr_1fr] items-center gap-3 bg-void-3 px-4 py-[10px] ${
                  c.status === 'gap'
                    ? 'shadow-[inset_0_0_0_1px_rgba(255,42,109,0.45)]'
                    : 'shadow-[inset_0_0_0_1px_#2A2A3A]'
                }`}
              >
                <span className="font-mono text-[13px] uppercase tracking-hud text-ink-100">
                  CH {c.number}
                </span>
                <span
                  className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-hud ${STATUS_COLOR[c.status]}`}
                >
                  <StatusGlyph status={STATUS_GLYPH[c.status]} size="sm" />
                  {c.status.toUpperCase()} · {c.cleanPct}%
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-hud text-ink-300">
                  <span aria-hidden="true" className="text-ink-500">
                    →
                  </span>
                  {TREATMENT_LABEL[c.treatment]}
                  {c.status === 'gap' ? (
                    <span className="ml-1 font-mono text-[9px] uppercase tracking-hud-wide text-neon-magenta-500">
                      PRIORITY
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* heatmap — Plotly CalibrationHeatmap (lazy; plotly chunk loads here) */}
      <Panel chamfer="md" brackets noHover>
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
            [ CALIBRATION HEATMAP ]
          </span>
          <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
            ROWS: CHAPTERS · COLS: EXERCISES · CELL = TAG
          </span>
        </div>
        <Suspense
          fallback={
            <p className="font-mono text-xs uppercase tracking-hud text-neon-cyan-500">
              {'FETCHING PLOT // CALIBRATION HEATMAP'}
            </p>
          }
        >
          <CalibrationHeatmap verdicts={calibration.verdicts} />
        </Suspense>
      </Panel>

      {/* SEAL gate panel */}
      <Panel chamfer="md" tone="magenta" brackets noHover>
        <div className="mb-[6px] flex items-center justify-between">
          <h3 className="font-display text-lg font-bold uppercase tracking-hud text-neon-magenta-500 [text-shadow:0_0_8px_rgba(255,42,109,0.30)]">
            {isSealed ? 'CALIBRATION SEALED' : 'COMMIT BEFORE PHASE 1 UNLOCKS'}
          </h3>
          <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-500">
            {isSealed ? 'P1 // LOCKED PENDING APPROVAL' : 'SEAL GATE // P1 LOCKED'}
          </span>
        </div>
        <p className="max-w-[720px] font-mono text-xs leading-5 text-ink-500">
          {isSealed
            ? 'REPORT WRITTEN TO THE STATUS LOG. PHASE 1 IS UNLOCKED IN THE DATA MODEL — IT STAYS LOCKED-PENDING-APPROVAL UNTIL MVP REVIEW.'
            : 'SEAL WRITES THIS REPORT TO THE STATUS LOG AS A PERMANENT ARTIFACT. PROOF REQUIRED: ONE COMMIT SHA OR POST URL, AND ONE PARAGRAPH.'}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
            {'NEXT STAGE: PHASE 1 // LA MASTERY'}
          </span>
          {isSealed ? (
            <GlowButton variant="secondary" size="lg" disabled>
              [ SEALED ]
            </GlowButton>
          ) : (
            <GlowButton
              variant="secondary"
              size="lg"
              pulse
              onClick={() => setSealModalOpen(true)}
            >
              [ SEAL & UNLOCK P1 ]
            </GlowButton>
          )}
        </div>
      </Panel>

      <CalibrationSealModal
        open={sealModalOpen}
        onClose={() => setSealModalOpen(false)}
        report={derived}
        onSeal={onSeal}
      />
    </div>
  );
}
