/**
 * CLEAN status glyph — hex frame + filled chevron interior.
 * Verbatim SVG geometry from `mockups/components-spec.md` § 2.
 * Color + glow come from the `.glyph--clean` class (see `hud.css`).
 * Reads "go, cleared, next."
 */
export function CleanGlyph() {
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
      <path
        d="M9.5 7.5 L16 12 L9.5 16.5 Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}
