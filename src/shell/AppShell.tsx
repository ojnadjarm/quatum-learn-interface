import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useHydrated } from '../hooks/useHydrated';
import { deriveStage, stageLabel } from '../lib/derive';
import { useStore } from '../store/rootStore';
import { BottomStatusBar } from './BottomStatusBar';
import { LeftRail } from './LeftRail';
import { RightRail } from './RightRail';
import { ScanLineOverlay } from './ScanLineOverlay';
import { TopBar } from './TopBar';

/**
 * Boot splash shown until the persisted store finishes rehydrating.
 * Prevents a flash of pre-localStorage state (e.g. "NO INTENTION SET" before
 * the saved intention loads).
 */
function BootSplash() {
  return (
    <div className="app-root flex min-h-screen flex-col items-center justify-center gap-3 bg-void-0">
      <span className="font-display text-2xl font-black uppercase tracking-hud text-ink-100 [text-shadow:0_0_18px_rgba(252,238,10,0.25)]">
        {'QUANTUM // MATH-PREP'}
      </span>
      <span className="font-mono text-xs uppercase tracking-hud-wide text-neon-cyan-500">
        {'BOOT // RESTORING SESSION'}
        <span className="caret" />
      </span>
    </div>
  );
}

/**
 * The persistent 4-panel HUD shell.
 *
 * CSS-grid frame: TopBar (full width) · LeftRail / Outlet / RightRail ·
 * BottomStatusBar (full width). Per CLAUDE.md the four chrome surfaces NEVER
 * re-render between routes — only the `<Outlet />` swaps. React Router keeps
 * `AppShell` mounted across child-route changes, so TopBar/LeftRail/RightRail/
 * BottomStatusBar instances are stable; their internal state (clocks, modal
 * open-state) survives navigation.
 *
 * Mounts the ScanLineOverlay once, gates render on store hydration, and
 * stamps `meta.lastOpenedAt` on first mount.
 */
export function AppShell() {
  const hydrated = useHydrated();
  const location = useLocation();
  const stage = useStore((s) =>
    deriveStage({ setup: s.setup, calibration: s.calibration }),
  );

  // Stamp the open timestamp once, after hydration, so it writes onto the
  // restored state rather than the slice default.
  useEffect(() => {
    if (!hydrated) return;
    useStore.setState((s) => ({
      meta: { ...s.meta, lastOpenedAt: new Date().toISOString() },
    }));
  }, [hydrated]);

  if (!hydrated) return <BootSplash />;

  return (
    <div
      className="app-root grid min-h-screen bg-void-0 text-ink-300"
      style={{
        gridTemplateColumns: '200px 1fr 300px',
        gridTemplateRows: '56px 1fr 40px',
        gridTemplateAreas:
          '"topbar topbar topbar" "leftrail center rightrail" "statusbar statusbar statusbar"',
      }}
      role="application"
      aria-label="Quantum Math Prep"
    >
      <ScanLineOverlay />

      <div style={{ gridArea: 'topbar' }}>
        <TopBar stageLabel={stageLabel(stage)} glitchKey={location.pathname} />
      </div>

      <div style={{ gridArea: 'leftrail' }}>
        <LeftRail stage={stage} />
      </div>

      <main style={{ gridArea: 'center' }} className="min-w-0 overflow-y-auto p-7">
        <Outlet />
      </main>

      <div style={{ gridArea: 'rightrail' }}>
        <RightRail />
      </div>

      <div style={{ gridArea: 'statusbar' }}>
        <BottomStatusBar />
      </div>
    </div>
  );
}
