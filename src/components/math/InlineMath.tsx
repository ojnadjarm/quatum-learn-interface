import { InlineMath as KatexInline } from 'react-katex';

export interface InlineMathProps {
  /** TeX source, e.g. `T \in \mathcal{L}(V)`. No surrounding `$`. */
  tex: string;
  className?: string;
}

/**
 * Inline KaTeX math primitive.
 *
 * Renders TeX inline within a line of text. KaTeX keeps its serif glyph
 * shapes — math typography is NOT themed to Orbitron (CLAUDE.md rule). Only
 * colors are overridden, via `src/styles/katex-overrides.css`.
 *
 * On a malformed expression KaTeX renders the source in the fail color
 * rather than throwing, so a bad exercise string never blanks the screen.
 */
export function InlineMath({ tex, className }: InlineMathProps) {
  return (
    <span className={className}>
      <KatexInline
        math={tex}
        errorColor="#FF3366"
        renderError={(err) => (
          <span className="font-mono text-status-fail-500" title={err.message}>
            {tex}
          </span>
        )}
      />
    </span>
  );
}
