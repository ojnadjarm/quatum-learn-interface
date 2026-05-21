import { BlockMath as KatexBlock } from 'react-katex';

export interface BlockMathProps {
  /** TeX source for a display-mode equation. No surrounding `$$`. */
  tex: string;
  className?: string;
}

/**
 * Block (display-mode) KaTeX math primitive.
 *
 * Renders a centered display equation on its own line. The display surface
 * gets an inset terminal-style background via `.katex-display` in
 * `katex-overrides.css`. Math glyphs keep their serifs (CLAUDE.md rule).
 *
 * On a malformed expression KaTeX renders the source in the fail color
 * rather than throwing.
 */
export function BlockMath({ tex, className }: BlockMathProps) {
  return (
    <div className={className}>
      <KatexBlock
        math={tex}
        errorColor="#FF3366"
        renderError={(err) => (
          <pre
            className="overflow-x-auto bg-void-3 p-3 font-mono text-sm text-status-fail-500 shadow-[inset_0_0_0_1px_#3A3A4E]"
            title={err.message}
          >
            {tex}
          </pre>
        )}
      />
    </div>
  );
}
