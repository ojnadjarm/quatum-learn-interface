/**
 * Ch 2 hero viz — change of basis.
 *
 * A fixed point P lives at the same place in the plane regardless of basis.
 * Two draggable custom basis vectors `b₁`, `b₂` define a skew grid; the readout
 * shows P's coordinates in the standard basis vs. the custom basis (found by
 * inverting the 2×2 basis matrix).
 */
import { type RefObject, useCallback, useRef, useState } from 'react';
import { Slider } from '../../components/primitives/Slider';
import { VizFrame } from '../VizFrame';
import { D3_COLORS, clampWorld, worldScale } from '../d3-utils';

const SIZE = 420;
const DOMAIN = 6;
const { x: sx, y: sy } = worldScale(SIZE, DOMAIN);

interface Vec {
  x: number;
  y: number;
}

function DragHandle({
  v,
  color,
  label,
  onDrag,
  svgRef,
}: {
  v: Vec;
  color: string;
  label: string;
  onDrag: (v: Vec) => void;
  svgRef: RefObject<SVGSVGElement>;
}) {
  const [active, setActive] = useState(false);
  const toWorld = useCallback(
    (e: React.PointerEvent) => {
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) return null;
      const px = ((e.clientX - rect.left) / rect.width) * SIZE;
      const py = ((e.clientY - rect.top) / rect.height) * SIZE;
      return {
        x: clampWorld(sx.invert(px), DOMAIN),
        y: clampWorld(sy.invert(py), DOMAIN),
      };
    },
    [svgRef],
  );
  return (
    <g>
      <defs>
        <marker
          id={`bah-${label}`}
          markerWidth="10"
          markerHeight="10"
          refX="7"
          refY="5"
          orient="auto"
        >
          <path d="M0,1 L8,5 L0,9 Z" fill={color} />
        </marker>
      </defs>
      <line
        x1={sx(0)}
        y1={sy(0)}
        x2={sx(v.x)}
        y2={sy(v.y)}
        stroke={color}
        strokeWidth={2.5}
        markerEnd={`url(#bah-${label})`}
      />
      <circle
        cx={sx(v.x)}
        cy={sy(v.y)}
        r={9}
        fill={active ? color : D3_COLORS.void2}
        stroke={color}
        strokeWidth={2}
        style={{ cursor: 'grab', filter: `drop-shadow(0 0 6px ${color})` }}
        onPointerDown={(e) => {
          (e.target as Element).setPointerCapture(e.pointerId);
          setActive(true);
        }}
        onPointerMove={(e) => {
          if (!active) return;
          const w = toWorld(e);
          if (w) onDrag(w);
        }}
        onPointerUp={(e) => {
          (e.target as Element).releasePointerCapture(e.pointerId);
          setActive(false);
        }}
      />
      <text
        x={sx(v.x) + 10}
        y={sy(v.y) - 8}
        fill={color}
        fontFamily="JetBrains Mono, monospace"
        fontSize={12}
      >
        {label}
      </text>
    </g>
  );
}

export function BasisChangeDemo() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [b1, setB1] = useState<Vec>({ x: 2, y: 1 });
  const [b2, setB2] = useState<Vec>({ x: -1, y: 2 });
  const [px, setPx] = useState(3);
  const [py, setPy] = useState(2);

  // P = px*e1 + py*e2. Solve [b1 b2] c = P for the custom coords c.
  const det = b1.x * b2.y - b1.y * b2.x;
  const degenerate = Math.abs(det) < 1e-4;
  const c1 = degenerate ? 0 : (px * b2.y - py * b2.x) / det;
  const c2 = degenerate ? 0 : (b1.x * py - b1.y * px) / det;

  const ticks: number[] = [];
  for (let i = -DOMAIN; i <= DOMAIN; i += 1) ticks.push(i);
  // skew-grid lines along b1 / b2
  const gridLines: Array<[number, number, number, number]> = [];
  for (let k = -6; k <= 6; k += 1) {
    gridLines.push([
      k * b1.x - 6 * b2.x,
      k * b1.y - 6 * b2.y,
      k * b1.x + 6 * b2.x,
      k * b1.y + 6 * b2.y,
    ]);
    gridLines.push([
      k * b2.x - 6 * b1.x,
      k * b2.y - 6 * b1.y,
      k * b2.x + 6 * b1.x,
      k * b2.y + 6 * b1.y,
    ]);
  }

  return (
    <VizFrame
      eyebrow="CH 2 · BASIS & DIMENSION"
      caption="The point P is fixed in the plane. Drag b₁ and b₂ to change the basis: the skew grid re-tiles the plane and P's coordinates change, while P itself stays put."
      controls={
        <>
          <Slider
            label="Pₓ"
            value={px}
            min={-5}
            max={5}
            step={0.5}
            onChange={setPx}
            display={px.toFixed(1)}
            tone="yellow"
          />
          <Slider
            label="Pᵧ"
            value={py}
            min={-5}
            max={5}
            step={0.5}
            onChange={setPy}
            display={py.toFixed(1)}
            tone="yellow"
          />
          <div
            className="bg-void-3 p-3 font-mono text-xs text-ink-100 shadow-[inset_0_0_0_1px_#3A3A4E] [font-variant-numeric:tabular-nums_slashed-zero]"
            style={{
              clipPath:
                'polygon(4px 0,100% 0,100% calc(100% - 4px),calc(100% - 4px) 100%,0 100%,0 4px)',
            }}
          >
            <div className="text-ink-500">STANDARD BASIS</div>
            <div className="text-neon-yellow-500">
              [P]ₑ = ({px.toFixed(1)}, {py.toFixed(1)})
            </div>
            <div className="mt-2 text-ink-500">CUSTOM BASIS B</div>
            <div className="text-neon-cyan-500">
              [P]_B = ({c1.toFixed(2)}, {c2.toFixed(2)})
            </div>
            <div className="mt-1 border-t border-dashed border-void-4 pt-1 text-ink-500">
              det[b₁ b₂] = {det.toFixed(2)}
              {degenerate ? ' · NOT A BASIS' : ''}
            </div>
          </div>
        </>
      }
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width="100%"
        role="img"
        aria-label="Change of basis"
      >
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={sx(t)}
              y1={0}
              x2={sx(t)}
              y2={SIZE}
              stroke={D3_COLORS.void3}
              strokeWidth={1}
            />
            <line
              x1={0}
              y1={sy(t)}
              x2={SIZE}
              y2={sy(t)}
              stroke={D3_COLORS.void3}
              strokeWidth={1}
            />
          </g>
        ))}
        {!degenerate &&
          gridLines.map((g) => (
            <line
              key={`${g[0]}-${g[1]}-${g[2]}-${g[3]}`}
              x1={sx(g[0])}
              y1={sy(g[1])}
              x2={sx(g[2])}
              y2={sy(g[3])}
              stroke={D3_COLORS.cyan}
              strokeWidth={1}
              opacity={0.2}
            />
          ))}
        <line
          x1={sx(-DOMAIN)}
          y1={sy(0)}
          x2={sx(DOMAIN)}
          y2={sy(0)}
          stroke={D3_COLORS.void5}
          strokeWidth={1.5}
        />
        <line
          x1={sx(0)}
          y1={sy(-DOMAIN)}
          x2={sx(0)}
          y2={sy(DOMAIN)}
          stroke={D3_COLORS.void5}
          strokeWidth={1.5}
        />
        <DragHandle
          v={b1}
          color={D3_COLORS.cyan}
          label="b₁"
          onDrag={setB1}
          svgRef={svgRef}
        />
        <DragHandle
          v={b2}
          color={D3_COLORS.magenta}
          label="b₂"
          onDrag={setB2}
          svgRef={svgRef}
        />
        <circle
          cx={sx(px)}
          cy={sy(py)}
          r={7}
          fill={D3_COLORS.yellow}
          style={{ filter: `drop-shadow(0 0 8px ${D3_COLORS.yellow})` }}
        />
        <text
          x={sx(px) + 11}
          y={sy(py) + 4}
          fill={D3_COLORS.yellow}
          fontFamily="JetBrains Mono, monospace"
          fontSize={12}
        >
          P
        </text>
      </svg>
    </VizFrame>
  );
}

export default BasisChangeDemo;
