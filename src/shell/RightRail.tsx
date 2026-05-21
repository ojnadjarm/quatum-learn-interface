import { GlowButton } from '../components/hud/GlowButton';
import { planMeta } from '../data/planMeta';
import { useStore } from '../store/rootStore';

/**
 * Persistent RightRail — operator context that never changes between routes.
 *
 * The Contract (4 bullets) + the Two Engines reframe + the FX/SYSTEM block
 * with the scan-line toggle. Content sourced from `data/planMeta.ts`. Lives
 * in the stable shell frame; does not remount on navigation.
 */
export function RightRail() {
  const scanlines = useStore((s) => s.settings.scanlinesEnabled);
  const toggleScanlines = useStore((s) => s.toggleScanlines);

  return (
    <aside
      aria-label="Operator context"
      className="flex w-[300px] flex-col gap-[18px] bg-void-1 p-6 shadow-[inset_1px_0_0_#3A3A4E]"
    >
      <div>
        <p className="mb-[10px] font-mono text-[11px] uppercase tracking-hud-wide text-ink-500">
          THE CONTRACT
        </p>
        <div className="flex flex-col gap-2">
          {planMeta.contract.map((bullet) => (
            <div
              key={bullet}
              className="relative pl-[14px] font-mono text-[11px] leading-4 tracking-[0.02em] text-ink-300"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 font-medium text-neon-cyan-500 [text-shadow:0_0_8px_rgba(5,217,232,0.30)]"
              >
                {'>'}
              </span>
              {bullet}
            </div>
          ))}
        </div>
      </div>

      <hr className="h-px border-0 bg-gradient-to-r from-transparent via-void-5 to-transparent" />

      <div>
        <p className="mb-[10px] font-mono text-[11px] uppercase tracking-hud-wide text-ink-500">
          TWO ENGINES
        </p>
        <div className="flex flex-col gap-[10px]">
          {planMeta.engines.map((engine, i) => (
            <div
              key={engine.label}
              style={{
                clipPath:
                  'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)',
              }}
              className="bg-void-3 px-3 py-[10px] font-mono text-[11px] leading-4 text-ink-300 shadow-[inset_0_0_0_1px_#2A2A3A]"
            >
              <span
                className={`mb-1 block text-[10px] font-medium uppercase tracking-hud-wide ${
                  i === 0
                    ? 'text-neon-cyan-500 [text-shadow:0_0_8px_rgba(5,217,232,0.30)]'
                    : 'text-neon-magenta-500 [text-shadow:0_0_8px_rgba(255,42,109,0.30)]'
                }`}
              >
                {engine.label}
              </span>
              {engine.body}
            </div>
          ))}
        </div>
        <p className="px-1 pt-1 font-mono text-xs italic leading-4 tracking-[0.02em] text-neon-cyan-400 [text-shadow:0_0_8px_rgba(5,217,232,0.20)]">
          {planMeta.enginesFooter}
        </p>
      </div>

      <hr className="h-px border-0 bg-gradient-to-r from-transparent via-void-5 to-transparent" />

      <div>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-hud-wide text-ink-500">
          {'FX // SYSTEM'}
        </p>
        <GlowButton
          variant="secondary"
          size="sm"
          aria-pressed={scanlines}
          onClick={toggleScanlines}
          className="w-full !justify-between"
        >
          <span aria-hidden="true">[FX:</span>
          <span>SCANLINES {scanlines ? 'ON' : 'OFF'}</span>
          <span aria-hidden="true">]</span>
        </GlowButton>
      </div>

      <div className="mt-auto">
        <p className="font-mono text-[10px] uppercase tracking-hud-wide text-ink-700">
          {'SHELL // PERSISTENT'}
        </p>
      </div>
    </aside>
  );
}
