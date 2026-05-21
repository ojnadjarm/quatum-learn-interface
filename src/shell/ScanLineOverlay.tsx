import { useStore } from '../store/rootStore';

/**
 * Scan-line FX overlay — a single fixed, pointer-events-none layer.
 *
 * Mounted once by AppShell, above all content. Visibility is driven by
 * `settings.scanlinesEnabled` (persisted to `qmp:v1`). The `scan` + `flicker`
 * animations are looping, but the `prefers-reduced-motion` block in
 * `globals.css` forces them off (and removes the gradient) when the OS or the
 * in-app override requests reduced motion — so we always render the element
 * when enabled and let CSS neutralize it.
 */
export function ScanLineOverlay() {
  const enabled = useStore((s) => s.settings.scanlinesEnabled);
  if (!enabled) return null;
  return <div className="scanlines" data-scanlines aria-hidden="true" />;
}
