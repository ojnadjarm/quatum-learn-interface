import { useState } from 'react';
import { GlowButton } from '../../components/hud/GlowButton';
import { Panel } from '../../components/hud/Panel';
import { StatusPill } from '../../components/hud/StatusPill';
import { TerminalInput } from '../../components/hud/TerminalInput';
import type { SetupTask } from '../../data/setupTasks';
import type { SetupTaskState } from '../../types';

/** Date-only display (`2026-05-12`) from an ISO timestamp. */
function dateOnly(iso: string): string {
  return iso.slice(0, 10);
}

export interface SetupTaskCardProps {
  task: SetupTask;
  /** Undefined = OPEN; otherwise LOGGED or DEFERRED. */
  state?: SetupTaskState;
  /**
   * Empty/first-run elevation — Task 01 at 0/5 gets the `START HERE` strip,
   * a yellow outline, and the sole `pulse` on its LOG CTA.
   */
  startHere?: boolean;
  onLog: (taskId: string, evidence: string) => void;
  onDefer: (taskId: string, evidence: string) => void;
  onReopen: (taskId: string) => void;
}

/**
 * One Setup task — renders in OPEN / LOGGED / DEFERRED state.
 *
 * OPEN exposes the evidence-capture terminal input (text/URL only — no image
 * upload, locked decision PLAN.md § "Open items" #2). LOGGED shows the stored
 * evidence with an `[ EDIT ]` re-open. DEFERRED (Task 05 `[ SKIP FOR NOW ]`)
 * shows the `▽` note and counts toward the 5/5 SEAL gate.
 */
export function SetupTaskCard({
  task,
  state,
  startHere = false,
  onLog,
  onDefer,
  onReopen,
}: SetupTaskCardProps) {
  const [evidence, setEvidence] = useState('');

  const status = state?.status;
  const isOpen = status === undefined;
  const isLogged = status === 'logged';
  const isDeferred = status === 'deferred';

  // Accent rail color: magenta (logged) / cyan (open) / dim (deferred).
  const tone = isOpen ? 'cyan' : isDeferred ? 'yellow' : 'magenta';
  const railClass = isDeferred
    ? 'bg-void-5'
    : isOpen
      ? 'bg-neon-cyan-500 shadow-glow-c-soft'
      : 'bg-neon-magenta-500 shadow-glow-m-soft';

  const trimmed = evidence.trim();

  return (
    <Panel
      chamfer="md"
      tone={tone}
      brackets
      noHover
      className={`pl-7 ${startHere ? 'shadow-[inset_0_0_0_1px_#FCEE0A,0_0_8px_rgba(252,238,10,0.30)]' : ''}`}
    >
      {/* Accent rail */}
      <span
        aria-hidden="true"
        className={`absolute bottom-[14px] left-0 top-[14px] w-[3px] ${
          startHere ? 'bg-neon-yellow-500 shadow-glow-y-soft' : railClass
        }`}
      />

      {startHere ? (
        <span
          style={{
            clipPath:
              'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)',
          }}
          className="mb-[10px] inline-flex items-center gap-2 bg-void-2 px-[10px] py-[3px] font-mono text-[10px] font-medium uppercase tracking-hud-wide text-neon-yellow-500 shadow-[inset_0_0_0_1px_#FCEE0A,0_0_8px_rgba(252,238,10,0.30)]"
        >
          <span aria-hidden="true" className="h-[6px] w-[6px] bg-neon-yellow-500" />
          STATUS · {task.index} → START HERE
        </span>
      ) : null}

      <div className="mb-1.5 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
          TASK {task.index}
        </span>
        {isLogged ? (
          <StatusPill variant="logged">
            LOGGED <span aria-hidden="true">──</span>{' '}
            {state ? dateOnly(state.completedAt) : ''}
          </StatusPill>
        ) : isDeferred ? (
          <StatusPill variant="locked">
            <span aria-hidden="true">▽</span> DEFERRED
          </StatusPill>
        ) : (
          <StatusPill variant="open">OPEN</StatusPill>
        )}
      </div>

      <h3 className="mb-1 font-display text-xl font-bold uppercase leading-[26px] tracking-hud text-ink-100">
        {task.title}
      </h3>
      <p className="mb-3 font-mono text-sm leading-[22px] text-ink-300">
        <span className="text-neon-cyan-500" aria-hidden="true">
          →{' '}
        </span>
        {task.detail}
      </p>
      <p className="mb-3 font-mono text-[11px] uppercase tracking-hud text-neon-cyan-500">
        DONE WHEN: {task.doneWhen}
      </p>

      {/* ---- LOGGED: evidence readout + edit ---- */}
      {isLogged && state ? (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-[13px] text-ink-300">
            <span className="mr-1.5 text-ink-500">EVIDENCE:</span>
            {state.evidence}
          </div>
          <button
            type="button"
            onClick={() => onReopen(task.id)}
            style={{
              clipPath:
                'polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px)',
            }}
            className="px-[10px] py-1 font-mono text-[10px] uppercase tracking-hud-wide text-neon-cyan-500 shadow-[inset_0_0_0_1px_#3A3A4E] transition-shadow hover:shadow-[inset_0_0_0_1px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)]"
          >
            [ EDIT ]
          </button>
        </div>
      ) : null}

      {/* ---- DEFERRED: deferred note + edit ---- */}
      {isDeferred && state ? (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-hud text-neon-cyan-500">
            <span
              aria-hidden="true"
              className="mr-1 text-neon-cyan-500 [text-shadow:0_0_8px_rgba(5,217,232,0.30)]"
            >
              ▽
            </span>
            DEFERRED · NEXT WINDOW UNANNOUNCED · COUNTS TOWARD 05/05
            {state.evidence ? ` · ${state.evidence}` : ''}
          </p>
          <button
            type="button"
            onClick={() => onReopen(task.id)}
            style={{
              clipPath:
                'polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px)',
            }}
            className="px-[10px] py-1 font-mono text-[10px] uppercase tracking-hud-wide text-neon-cyan-500 shadow-[inset_0_0_0_1px_#3A3A4E] transition-shadow hover:shadow-[inset_0_0_0_1px_#05D9E8,0_0_8px_rgba(5,217,232,0.30)]"
          >
            [ EDIT ]
          </button>
        </div>
      ) : null}

      {/* ---- OPEN: evidence capture ---- */}
      {isOpen ? (
        <div className="flex flex-col gap-[10px]">
          {task.statusNote ? (
            <p className="font-mono text-[11px] uppercase tracking-hud text-neon-magenta-500">
              {task.statusNote}
            </p>
          ) : null}
          <span className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
            EVIDENCE:
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <TerminalInput
              aria-label={`Task ${task.index} evidence`}
              placeholder={task.evidencePlaceholder}
              value={evidence}
              onChange={(e) => setEvidence(e.target.value)}
              className="min-w-[260px] flex-1"
            />
            <GlowButton
              variant={startHere ? 'primary' : 'ghost'}
              size={startHere ? 'md' : 'sm'}
              pulse={startHere}
              disabled={trimmed.length === 0}
              onClick={() => onLog(task.id, evidence)}
              aria-label={`Log Task ${task.index} evidence`}
            >
              {startHere ? 'LOG TASK' : '[ LOG ]'}
            </GlowButton>
            {task.deferrable ? (
              <GlowButton
                variant="ghost"
                size="sm"
                onClick={() => onDefer(task.id, evidence)}
                aria-label={`Skip Task ${task.index} for now and tag as deferred`}
              >
                [ SKIP FOR NOW ]
              </GlowButton>
            ) : null}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-hud text-ink-700">
            PASTE A LINK OR DESCRIPTION · NO EVIDENCE = NO SEAL
          </span>
        </div>
      ) : null}
    </Panel>
  );
}
