import { useState } from 'react';
import { GlowButton } from '../../components/hud/GlowButton';
import { SegmentedProgress } from '../../components/hud/SegmentedProgress';
import { setupTasks } from '../../data/setupTasks';
import { formatFraction } from '../../lib/format';
import { type SetupSealInput, SetupSealModal } from './SetupSealModal';
import { SetupTaskCard } from './SetupTaskCard';
import { useSetupActions } from './useSetupActions';

/**
 * Setup section — the 5-task checklist + the SEAL gate.
 *
 * Mirrors the Setup section of `mockups/setup-and-report.html` (Round 0.4
 * signed-off). The empty/first-run state is simply what 0/5-logged renders:
 * Task 01 is elevated with `START HERE` + the sole `pulse`, the SEAL panel is
 * locked. On SEAL the Status Log auto-writes a `sealed` entry and
 * `setup.sealed` flips — `deriveStage` then unlocks Calibration.
 */
export function SetupChecklist() {
  const {
    tasks,
    sealed,
    progress,
    logSetupTask,
    deferSetupTask,
    reopenSetupTask,
    sealSetup,
    appendLogEntry,
  } = useSetupActions();
  const [sealModalOpen, setSealModalOpen] = useState(false);

  const isEmpty = progress.done === 0;
  const isSealed = Boolean(sealed);

  const onSeal = ({ paragraph, commit }: SetupSealInput) => {
    sealSetup({ paragraph, commit });
    // Auto-write the Status Log entry (CLAUDE.md mechanism #4 — full paragraph).
    appendLogEntry({
      type: 'sealed',
      stage: 'SETUP',
      date: new Date().toISOString().slice(0, 10),
      summary: 'SETUP SEALED · 05/05 TASKS · CALIBRATION UNLOCKED',
      paragraph: paragraph.trim(),
      commit: commit.trim(),
    });
    setSealModalOpen(false);
  };

  const headerLabel = isSealed
    ? `SETUP · SEALED · ${formatFraction(progress.done, progress.total)} LOGGED`
    : isEmpty
      ? 'SETUP · 00/05 LOGGED · NO EVIDENCE'
      : `SETUP · ${formatFraction(progress.done, progress.total)} LOGGED · EVIDENCE PRESENT`;

  return (
    <div className="flex flex-col gap-6">
      {/* ---- Section header ---- */}
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-void-5 pb-[18px]">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[32px] font-black uppercase leading-[38px] tracking-hud text-neon-yellow-500 [text-shadow:0_0_18px_rgba(252,238,10,0.30)]">
            SETUP <span className="text-neon-magenta-500">{'//'}</span> ADMIN BOOTSTRAP
          </h1>
          <span
            className={`font-mono text-[11px] font-medium uppercase tracking-hud ${
              isEmpty ? 'text-neon-magenta-500' : 'text-ink-500'
            }`}
          >
            {headerLabel}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`font-mono text-[11px] font-medium uppercase tracking-hud ${
              isEmpty ? 'text-neon-magenta-500' : 'text-neon-yellow-500'
            }`}
          >
            {formatFraction(progress.done, progress.total)} LOGGED
          </span>
          <SegmentedProgress
            total={progress.total}
            filled={progress.done}
            tone={isEmpty ? 'magenta' : 'yellow'}
            label={`${progress.done} of ${progress.total} setup tasks logged`}
          />
        </div>
      </header>

      {/* ---- Task stack ---- */}
      <div className="flex flex-col gap-[18px]">
        {setupTasks.map((task, i) => (
          <SetupTaskCard
            key={task.id}
            task={task}
            state={tasks[task.id]}
            startHere={isEmpty && i === 0}
            onLog={logSetupTask}
            onDefer={deferSetupTask}
            onReopen={reopenSetupTask}
          />
        ))}
      </div>

      {/* ---- SEAL gate footer ---- */}
      <div
        style={{
          clipPath:
            'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)',
        }}
        className={`flex flex-wrap items-center justify-between gap-6 bg-void-1 px-7 py-[22px] shadow-panel-inset ${
          progress.allDone && !isSealed ? '' : 'shadow-[inset_0_0_0_1px_#3A3A4E]'
        }`}
      >
        <div className="flex flex-col gap-1">
          {isSealed ? (
            <>
              <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-neon-magenta-500">
                SETUP SEALED <span className="text-neon-magenta-500">{'//'}</span>{' '}
                CALIBRATION UNLOCKED
              </span>
              <span className="font-mono text-[10px] uppercase tracking-hud text-ink-700">
                LOG ENTRY WRITTEN · {sealed ? sealed.at.slice(0, 10) : ''}
              </span>
            </>
          ) : progress.allDone ? (
            <>
              <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
                SEAL GATE <span className="text-neon-magenta-500">{'//'}</span> 05/05
                COMPLETE
              </span>
              <span className="font-mono text-[10px] uppercase tracking-hud text-ink-700">
                SEAL WRITES A PARAGRAPH + COMMIT SHA OR POST URL TO THE LOG
              </span>
            </>
          ) : (
            <>
              <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-neon-magenta-500">
                SEAL LOCKED <span className="text-neon-magenta-500">{'//'}</span>{' '}
                {formatFraction(progress.done, progress.total)} LOGGED
              </span>
              <span className="font-mono text-[10px] uppercase tracking-hud text-ink-700">
                LOG ALL 05 TASKS · THEN PARAGRAPH + COMMIT SHA OR POST URL
              </span>
            </>
          )}
        </div>

        {isSealed ? (
          <GlowButton variant="secondary" size="lg" disabled>
            [ SEALED ]
          </GlowButton>
        ) : (
          <GlowButton
            variant="secondary"
            size="lg"
            disabled={!progress.allDone}
            pulse={progress.allDone}
            onClick={() => setSealModalOpen(true)}
          >
            {progress.allDone
              ? '[ SEAL SETUP ]'
              : `[ SEAL LOCKED · ${formatFraction(progress.done, progress.total)} ]`}
          </GlowButton>
        )}
      </div>

      <SetupSealModal
        open={sealModalOpen}
        onClose={() => setSealModalOpen(false)}
        tasks={tasks}
        onSeal={onSeal}
      />
    </div>
  );
}
