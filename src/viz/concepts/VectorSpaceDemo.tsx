/**
 * Ch 1 hero viz — vector spaces, span, linear combination.
 *
 * Two draggable 2D vectors `u`, `v` plus α/β sliders. The live readout shows
 * `αu + βv` and the span overlay shades the subspace they generate (a line if
 * collinear, the whole plane otherwise). Pure SVG + d3-utils scales.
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

function Arrow({
  v,
  color,
  label,
  onDrag,
  svgRef,
}: {
  v: Vec;
  color: string;
  label: string;
  onDrag?: (v: Vec) => void;
  svgRef: RefObject<SVGSVGElement>;
}) {
  const [active, setActive] = useState(false);
  const head = { x: sx(v.x), y: sy(v.y) };
  const origin = { x: sx(0), y: sy(0) };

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
          id={`ah-${label}`}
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
        x1={origin.x}
        y1={origin.y}
        x2={head.x}
        y2={head.y}
        stroke={color}
        strokeWidth={2.5}
        markerEnd={`url(#ah-${label})`}
      />
      {onDrag ? (
        <circle
          cx={head.x}
          cy={head.y}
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
      ) : null}
      <text
        x={head.x + 10}
        y={head.y - 8}
        fill={color}
        fontFamily="JetBrains Mono, monospace"
        fontSize={12}
      >
        {label}
      </text>
    </g>
  );
}

export function VectorSpaceDemo() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [u, setU] = useState<Vec>({ x: 3, y: 1 });
  const [v, setV] = useState<Vec>({ x: -1, y: 2.5 });
  const [alpha, setAlpha] = useState(1);
  const [beta, setBeta] = useState(1);
  const [showSpan, setShowSpan] = useState(true);

  const combo: Vec = { x: alpha * u.x + beta * v.x, y: alpha * u.y + beta * v.y };
  const cross = u.x * v.y - u.y * v.x;
  const collinear = Math.abs(cross) < 1e-3;

  const ticks: number[] = [];
  for (let i = -DOMAIN; i <= DOMAIN; i += 1) ticks.push(i);

  return (
    <VizFrame
      eyebrow="CH 1 · VECTOR SPACES"
      caption="Drag the heads of u and v. The yellow point is the linear combination αu + βv. Their span is every such combination — a line if they are collinear, the whole plane otherwise."
      controls={
        <>
          <Slider
            label="α"
            value={alpha}
            min={-3}
            max={3}
            step={0.1}
            onChange={setAlpha}
            display={alpha.toFixed(1)}
            tone="yellow"
          />
          <Slider
            label="β"
            value={beta}
            min={-3}
            max={3}
            step={0.1}
            onChange={setBeta}
            display={beta.toFixed(1)}
            tone="yellow"
          />
          <button
            type="button"
            onClick={() => setShowSpan((s) => !s)}
            aria-pressed={showSpan}
            className="self-start font-mono text-[10px] uppercase tracking-hud text-neon-cyan-500 hover:text-neon-cyan-400"
          >
            [ SPAN OVERLAY {showSpan ? 'ON' : 'OFF'} ]
          </button>
          <div
            className="bg-void-3 p-3 font-mono text-xs text-ink-100 shadow-[inset_0_0_0_1px_#3A3A4E] [font-variant-numeric:tabular-nums_slashed-zero]"
            style={{
              clipPath:
                'polygon(4px 0,100% 0,100% calc(100% - 4px),calc(100% - 4px) 100%,0 100%,0 4px)',
            }}
          >
            <div className="text-neon-cyan-500">
              u = ({u.x.toFixed(1)}, {u.y.toFixed(1)})
            </div>
            <div className="text-neon-magenta-500">
              v = ({v.x.toFixed(1)}, {v.y.toFixed(1)})
            </div>
            <div className="mt-1 text-neon-yellow-500">
              αu + βv = ({combo.x.toFixed(2)}, {combo.y.toFixed(2)})
            </div>
            <div className="mt-1 border-t border-dashed border-void-4 pt-1 text-ink-500">
              SPAN = {collinear ? 'LINE · DIM 1' : 'PLANE · DIM 2'}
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
        aria-label="Vector space linear combination"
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
        {showSpan ? (
          collinear ? (
            <line
              x1={sx(-u.x * 10)}
              y1={sy(-u.y * 10)}
              x2={sx(u.x * 10)}
              y2={sy(u.y * 10)}
              stroke={D3_COLORS.cyan}
              strokeWidth={1.5}
              strokeDasharray="6 4"
              opacity={0.5}
            />
          ) : (
            <rect
              x={0}
              y={0}
              width={SIZE}
              height={SIZE}
              fill={D3_COLORS.cyan}
              opacity={0.05}
            />
          )
        ) : null}
        <line
          x1={sx(0)}
          y1={sy(0)}
          x2={sx(combo.x)}
          y2={sy(combo.y)}
          stroke={D3_COLORS.yellow}
          strokeWidth={2.5}
          strokeDasharray="2 2"
          opacity={0.4}
        />
        <Arrow v={u} color={D3_COLORS.cyan} label="u" onDrag={setU} svgRef={svgRef} />
        <Arrow
          v={v}
          color={D3_COLORS.magenta}
          label="v"
          onDrag={setV}
          svgRef={svgRef}
        />
        <circle
          cx={sx(combo.x)}
          cy={sy(combo.y)}
          r={6}
          fill={D3_COLORS.yellow}
          style={{ filter: `drop-shadow(0 0 6px ${D3_COLORS.yellow})` }}
        />
      </svg>
    </VizFrame>
  );
}

export default VectorSpaceDemo;
