import { useNavigate } from 'react-router-dom';
import { GlowButton } from '../../components/hud/GlowButton';
import { Panel } from '../../components/hud/Panel';
import { useStore } from '../../store/rootStore';

/** Per-type marker glyph + accent. */
const TYPE_META: Record<
  'sealed' | 'logged' | 'event',
  { marker: string; accent: string }
> = {
  sealed: { marker: '▣', accent: 'text-neon-magenta-500' },
  logged: { marker: '◇', accent: 'text-neon-cyan-500' },
  event: { marker: '△', accent: 'text-neon-yellow-500' },
};

/**
 * Dashboard Status Log preview — the last 3 entries (CLAUDE.md mechanism #4).
 *
 * Reads the log slice newest-first. SEAL gates auto-write `sealed` entries here.
 * Shows the `LOG EMPTY · NO SEAL YET` empty state on a first run.
 */
export function StatusLogPreview() {
  const navigate = useNavigate();
  const entries = useStore((s) => s.log.entries);
  const preview = entries.slice(0, 3);

  return (
    <Panel chamfer="md" brackets noHover className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] font-medium uppercase tracking-hud text-ink-500">
          STATUS LOG
        </p>
        <GlowButton variant="ghost" size="sm" onClick={() => navigate('/log')}>
          {'[ INDEX // ALL ]'}
        </GlowButton>
      </div>

      {preview.length === 0 ? (
        <p className="font-mono text-[12px] uppercase tracking-hud text-ink-500">
          <span className="mr-2 text-neon-cyan-500">{'>'}</span>
          LOG EMPTY · NO SEAL YET
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {preview.map((e) => {
            const meta = TYPE_META[e.type];
            return (
              <div
                key={e.id}
                className="flex items-baseline gap-3 border-b border-void-4 pb-2 last:border-b-0 last:pb-0"
              >
                <span className="font-mono text-[10px] tracking-hud-wide text-ink-700">
                  {e.date}
                </span>
                <span className="font-mono text-[12px] uppercase tracking-hud text-ink-100">
                  <span className={`mr-2 ${meta.accent}`} aria-hidden="true">
                    {meta.marker}
                  </span>
                  {e.summary}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </Panel>
  );
}
