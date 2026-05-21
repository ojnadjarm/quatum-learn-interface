/**
 * Splits an exercise prompt into KaTeX-rendered math and plain-text segments.
 *
 * Supports two inline delimiter styles: `\( ... \)` and `$ ... $`, plus block
 * `$$ ... $$`. The calibration content (`data/calibrationProtocol.ts`) uses
 * `\( ... \)`. Math segments render through the `InlineMath` / `BlockMath`
 * primitives — never via a runtime markdown parser (CLAUDE.md).
 */
import { Fragment, type ReactNode } from 'react';
import { BlockMath } from '../components/math/BlockMath';
import { InlineMath } from '../components/math/InlineMath';

interface Segment {
  kind: 'text' | 'inline' | 'block';
  value: string;
}

/** Matches `$$...$$` (block), `$...$` (inline), or `\(...\)` (inline). */
const TOKEN = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$|\\\(([\s\S]+?)\\\)/g;

/** Tokenize a prompt string into ordered text / math segments. */
function tokenize(prompt: string): Segment[] {
  const segments: Segment[] = [];
  let lastIndex = 0;
  TOKEN.lastIndex = 0;
  let match: RegExpExecArray | null = TOKEN.exec(prompt);
  while (match !== null) {
    if (match.index > lastIndex) {
      segments.push({ kind: 'text', value: prompt.slice(lastIndex, match.index) });
    }
    const [, block, dollarInline, parenInline] = match;
    if (block !== undefined) {
      segments.push({ kind: 'block', value: block });
    } else {
      segments.push({ kind: 'inline', value: dollarInline ?? parenInline ?? '' });
    }
    lastIndex = match.index + match[0].length;
    match = TOKEN.exec(prompt);
  }
  if (lastIndex < prompt.length) {
    segments.push({ kind: 'text', value: prompt.slice(lastIndex) });
  }
  return segments;
}

/**
 * Render a TeX-bearing prompt string. Inline math stays in flow; block math
 * breaks onto its own line. Returns a React node ready to drop into JSX.
 */
export function renderMath(prompt: string): ReactNode {
  const segments = tokenize(prompt);
  return (
    <>
      {segments.map((seg, i) => {
        const key = `${seg.kind}-${i}-${seg.value.slice(0, 8)}`;
        if (seg.kind === 'block') return <BlockMath key={key} tex={seg.value} />;
        if (seg.kind === 'inline') return <InlineMath key={key} tex={seg.value} />;
        return <Fragment key={key}>{seg.value}</Fragment>;
      })}
    </>
  );
}
