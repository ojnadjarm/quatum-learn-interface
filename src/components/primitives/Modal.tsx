import { type ReactNode, useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Panel } from '../hud/Panel';

export interface ModalProps {
  /** Whether the modal is mounted + visible. */
  open: boolean;
  /** Called on Esc or veil click (unless `dismissable` is false). */
  onClose: () => void;
  /** Modal title — rendered as the labelled heading. */
  title: string;
  children: ReactNode;
  /**
   * Allow Esc / veil-click dismissal. Default `true`. Set `false` for
   * destructive-confirm modals where the safe default must be explicit
   * (per the Round 0.4 exit-modal fix).
   */
  dismissable?: boolean;
  /** Inset accent for the holo-panel. Default `cyan`. */
  tone?: 'yellow' | 'cyan' | 'magenta';
}

/**
 * Holo-panel modal — backdrop-blurred overlay with a chamfered HUD panel.
 *
 * Portals to `document.body`, traps Esc, locks body scroll, restores focus to
 * the previously-focused element on close. `backdrop-filter` degrades to a
 * solid veil where unsupported. Max two simultaneous (PLAN.md) — callers
 * enforce that.
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  dismissable = true,
  tone = 'cyan',
}: ModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && dismissable) {
        e.stopPropagation();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    // Move focus into the panel.
    panelRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      restoreFocusRef.current?.focus?.();
    };
  }, [open, dismissable, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-6"
      // Solid fallback first, blur layered on for supporting browsers.
      style={{
        background: 'rgba(10,10,15,0.78)',
        backdropFilter: 'blur(12px) saturate(1.2)',
        WebkitBackdropFilter: 'blur(12px) saturate(1.2)',
      }}
      onMouseDown={(e) => {
        if (dismissable && e.target === e.currentTarget) onClose();
      }}
    >
      <Panel
        ref={panelRef}
        tabIndex={-1}
        // biome-ignore lint/a11y/useSemanticElements: native <dialog> would override the HUD panel chrome + focus model.
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        chamfer="lg"
        tone={tone}
        brackets
        noHover
        className="w-full max-w-[560px] outline-none"
        style={{ background: 'rgba(18,18,26,0.92)' }}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2
            id={titleId}
            className="font-display text-xl font-bold uppercase tracking-hud text-ink-100"
          >
            {title}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="font-mono text-xs uppercase tracking-hud-wide text-ink-500 transition-colors hover:text-neon-magenta-500"
          >
            [ X ]
          </button>
        </div>
        {children}
      </Panel>
    </div>,
    document.body,
  );
}
