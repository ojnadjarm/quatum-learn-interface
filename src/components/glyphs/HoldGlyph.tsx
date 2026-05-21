/**
 * HOLD status glyph — hex frame + three horizontal bars interior.
 * Verbatim SVG geometry from `mockups/components-spec.md` § 2.
 * Color + glow come from the `.glyph--hold` class (see `hud.css`).
 * Reads "queued, paused, re-examine."
 */
export function HoldGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <polygon
        points="12,1 21.5,6.5 21.5,17.5 12,23 2.5,17.5 2.5,6.5"
        strokeWidth="2"
      />
      <line x1="7" y1="9.5" x2="17" y2="9.5" strokeWidth="2" />
      <line x1="7" y1="12" x2="17" y2="12" strokeWidth="2" />
      <line x1="7" y1="14.5" x2="17" y2="14.5" strokeWidth="2" />
    </svg>
  );
}
