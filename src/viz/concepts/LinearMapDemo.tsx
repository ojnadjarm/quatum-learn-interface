/**
 * Ch 3 hero viz — linear maps.
 *
 * An editable 2×2 matrix M transforms the unit square. The deformed image is
 * drawn over the original; det(M) (the signed area scale) and rank(M) are
 * computed live. When det = 0 the map collapses the plane to a line — rank 1.
 */
import { useState } from 'react';
import { Slider } from '../../components/primitives/Slider';
import { VizFrame } from '../VizFrame';
import { D3_COLORS, worldScale } from '../d3-utils';

const SIZE = 420;
const DOMAIN = 4;
const { x: sx, y: sy } = worldScale(SIZE, DOMAIN);

interface M2 {
  a: number;
  b: number;
  c: number;
  d: number;
}

/** Apply M to a column vector. */
function apply(m: M2, x: number, y: number): [number, number] {
  return [m.a * x + m.b * y, m.c * x + m.d * y];
}

function rankOf(m: M2): number {
  const det = m.a * m.d - m.b * m.c;
  if (Math.abs(det) > 1e-6) return 2;
  const zero = [m.a, m.b, m.c, m.d].every((v) => Math.abs(v) < 1e-6);
  return zero ? 0 : 1;
}

export function LinearMapDemo() {
  const [m, setM] = useState<M2>({ a: 1.2, b: 0.6, c: -0.4, d: 1 });
  const det = m.a * m.d - m.b * m.c;
  const rank = rankOf(m);

  // unit square corners -> transformed image
  const unit: Array<[number, number]> = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ];
  const image = unit.map(([x, y]) => apply(m, x, y));
  const polyPts = (pts: Array<[number, number]>) =>
    pts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ');

  const ticks: number[] = [];
  for (let i = -DOMAIN; i <= DOMAIN; i += 1) ticks.push(i);

  const Entry = ({ k, label }: { k: keyof M2; label: string }) => (
    <Slider
      label={label}
      value={m[k]}
      min={-3}
      max={3}
      step={0.1}
      onChange={(v) => setM((p) => ({ ...p, [k]: v }))}
      display={m[k].toFixed(1)}
      tone="cyan"
    />
  );

  return (
    <VizFrame
      eyebrow="CH 3 · LINEAR MAPS"
      caption="The matrix M maps the unit square (cyan) to the parallelogram (yellow). det(M) is the signed area scale; rank(M) drops to 1 when M flattens the plane onto a line."
      controls={
        <>
          <div className="font-mono text-[10px] uppercase tracking-hud text-neon-cyan-500">
            MATRIX M · 2×2
          </div>
          <Entry k="a" label="a" />
          <Entry k="b" label="b" />
          <Entry k="c" label="c" />
          <Entry k="d" label="d" />
          <div
            className="bg-void-3 p-3 font-mono text-xs text-ink-100 shadow-[inset_0_0_0_1px_#3A3A4E] [font-variant-numeric:tabular-nums_slashed-zero]"
            style={{
              clipPath:
                'polygon(4px 0,100% 0,100% calc(100% - 4px),calc(100% - 4px) 100%,0 100%,0 4px)',
            }}
          >
            <div className="text-ink-500">
              M = [{m.a.toFixed(1)} {m.b.toFixed(1)} ; {m.c.toFixed(1)} {m.d.toFixed(1)}
              ]
            </div>
            <div
              className={
                det < 0 ? 'mt-1 text-neon-magenta-500' : 'mt-1 text-neon-yellow-500'
              }
            >
              det(M) = {det.toFixed(3)}
              {det < 0 ? ' · ORIENTATION FLIP' : ''}
            </div>
            <div className={rank < 2 ? 'text-neon-magenta-500' : 'text-neon-cyan-500'}>
              rank(M) = {rank} {rank < 2 ? '· SINGULAR' : '· INVERTIBLE'}
            </div>
            <div className="mt-1 border-t border-dashed border-void-4 pt-1 text-ink-500">
              nullity = {2 - rank} · (rank-nullity: {rank} + {2 - rank} = 2)
            </div>
          </div>
        </>
      }
    >
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width="100%"
        role="img"
        aria-label="Linear map of the unit square"
      >
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={sx(t)}
              y1={0}
              x2={sx(t)}
              y2={SIZE}
              stroke={D3_COLORS.void4}
              strokeWidth={t === 0 ? 1.5 : 1}
            />
            <line
              x1={0}
              y1={sy(t)}
              x2={SIZE}
              y2={sy(t)}
              stroke={D3_COLORS.void4}
              strokeWidth={t === 0 ? 1.5 : 1}
            />
          </g>
        ))}
        {/* original unit square */}
        <polygon
          points={polyPts(unit)}
          fill={D3_COLORS.cyan}
          fillOpacity={0.08}
          stroke={D3_COLORS.cyan}
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />
        {/* transformed image */}
        <polygon
          points={polyPts(image)}
          fill={det < 0 ? D3_COLORS.magenta : D3_COLORS.yellow}
          fillOpacity={0.16}
          stroke={det < 0 ? D3_COLORS.magenta : D3_COLORS.yellow}
          strokeWidth={2.5}
          style={{
            filter: `drop-shadow(0 0 6px ${det < 0 ? D3_COLORS.magenta : D3_COLORS.yellow})`,
          }}
        />
        {/* basis image arrows */}
        {(['a', 'b'] as const).map((which) => {
          const [ex, ey] = which === 'a' ? apply(m, 1, 0) : apply(m, 0, 1);
          const col = which === 'a' ? D3_COLORS.yellow : D3_COLORS.magenta;
          return (
            <line
              key={which}
              x1={sx(0)}
              y1={sy(0)}
              x2={sx(ex)}
              y2={sy(ey)}
              stroke={col}
              strokeWidth={3}
            />
          );
        })}
        <circle cx={sx(0)} cy={sy(0)} r={4} fill={D3_COLORS.ink100} />
      </svg>
    </VizFrame>
  );
}

export default LinearMapDemo;
