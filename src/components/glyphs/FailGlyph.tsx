/**
 * FAIL status glyph — hex frame + X interior.
 * Verbatim SVG geometry from `mockups/components-spec.md` § 2.
 * Color + glow come from the `.glyph--fail` class (see `hud.css`).
 * Reads "blocked, failed, requires work."
 */
export function FailGlyph() {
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
      <line x1="8.25" y1="8.25" x2="15.75" y2="15.75" strokeWidth="2.25" />
      <line x1="15.75" y1="8.25" x2="8.25" y2="15.75" strokeWidth="2.25" />
    </svg>
  );
}
