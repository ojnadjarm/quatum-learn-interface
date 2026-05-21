/**
 * Ch 6 hero viz — Gram-Schmidt orthogonalization.
 *
 * Two draggable input vectors v₁, v₂. A step scrubber walks the construction:
 * (0) inputs, (1) normalize e₁, (2) project v₂ onto e₁, (3) subtract → the
 * orthogonal component, (4) normalize → orthonormal basis e₁, e₂.
 */
import { type RefObject, useCallback, useRef, useState } from 'react';
import { VizFrame } from '../VizFrame';
import { D3_COLORS, clampWorld, worldScale } from '../d3-utils';

const SIZE = 420;
const DOMAIN = 5;
const { x: sx, y: sy } = worldScale(SIZE, DOMAIN);

interface Vec {
  x: number;
  y: number;
}

const dot = (a: Vec, b: Vec) => a.x * b.x + a.y * b.y;
const norm = (a: Vec) => Math.hypot(a.x, a.y);
const scale = (a: Vec, k: number): Vec => ({ x: a.x * k, y: a.y * k });
const sub = (a: Vec, b: Vec): Vec => ({ x: a.x - b.x, y: a.y - b.y });

const STEPS = [
  'INPUTS · v₁, v₂',
  'NORMALIZE · e₁ = v₁ / ‖v₁‖',
  'PROJECT · proj = ⟨v₂,e₁⟩ e₁',
  'SUBTRACT · w = v₂ − proj',
  'NORMALIZE · e₂ = w / ‖w‖',
] as const;

function VLine({
  from,
  to,
  color,
  dash,
  width = 2.5,
}: { from: Vec; to: Vec; color: string; dash?: string; width?: number }) {
  return (
    <line
      x1={sx(from.x)}
      y1={sy(from.y)}
      x2={sx(to.x)}
      y2={sy(to.y)}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dash}
    />
  );
}

function Handle({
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
      <VLine from={{ x: 0, y: 0 }} to={v} color={color} />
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

export function GramSchmidtDemo() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [v1, setV1] = useState<Vec>({ x: 3, y: 1 });
  const [v2, setV2] = useState<Vec>({ x: 1, y: 3 });
  const [step, setStep] = useState(0);

  const n1 = norm(v1) || 1;
  const e1 = scale(v1, 1 / n1);
  const proj = scale(e1, dot(v2, e1));
  const w = sub(v2, proj);
  const n2 = norm(w) || 1;
  const e2 = scale(w, 1 / n2);

  const ticks: number[] = [];
  for (let i = -DOMAIN; i <= DOMAIN; i += 1) ticks.push(i);

  return (
    <VizFrame
      eyebrow="CH 6 · GRAM-SCHMIDT"
      caption="Drag v₁ and v₂, then scrub the steps. Gram-Schmidt subtracts the parallel component of v₂ to leave a piece orthogonal to e₁, then normalizes — producing an orthonormal basis."
      controls={
        <>
          <div className="font-mono text-[10px] uppercase tracking-hud text-neon-cyan-500">
            STEP {step + 1} / {STEPS.length}
          </div>
          <div className="flex gap-[3px]" aria-label="Gram-Schmidt step scrubber">
            {STEPS.map((s, i) => (
              <button
                key={s}
                type="button"
                aria-label={`Step ${i + 1}: ${s}`}
                aria-current={i === step}
                onClick={() => setStep(i)}
                className="h-[18px] flex-1"
                style={{
                  background: i <= step ? D3_COLORS.cyan : D3_COLORS.void4,
                  boxShadow: i === step ? `0 0 8px ${D3_COLORS.cyan}` : 'none',
                }}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="font-mono text-[10px] uppercase tracking-hud text-ink-300 hover:text-ink-100"
            >
              [ ← PREV ]
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              className="font-mono text-[10px] uppercase tracking-hud text-neon-cyan-500 hover:text-neon-cyan-400"
            >
              [ NEXT → ]
            </button>
          </div>
          <div
            className="bg-void-3 p-3 font-mono text-xs text-ink-100 shadow-[inset_0_0_0_1px_#3A3A4E] [font-variant-numeric:tabular-nums_slashed-zero]"
            style={{
              clipPath:
                'polygon(4px 0,100% 0,100% calc(100% - 4px),calc(100% - 4px) 100%,0 100%,0 4px)',
            }}
          >
            <div className="text-neon-cyan-500">{STEPS[step]}</div>
            <div className="mt-1 text-ink-500">
              ⟨e₁, e₂⟩ = {dot(e1, e2).toFixed(3)} (≈ 0)
            </div>
            <div className="text-ink-500">
              ‖e₁‖ = {norm(e1).toFixed(3)} · ‖e₂‖ = {norm(e2).toFixed(3)}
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
        aria-label="Gram-Schmidt orthogonalization"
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
        {/* projection construction (steps 2-3) */}
        {step >= 2 ? (
          <VLine
            from={{ x: 0, y: 0 }}
            to={proj}
            color={D3_COLORS.ink500}
            dash="4 3"
            width={2}
          />
        ) : null}
        {step === 3 ? (
          <VLine from={proj} to={v2} color={D3_COLORS.clean} dash="3 3" width={2} />
        ) : null}
        {/* the orthogonal component w at step 3 */}
        {step >= 3 ? (
          <VLine from={{ x: 0, y: 0 }} to={w} color={D3_COLORS.clean} width={2.5} />
        ) : null}
        {/* result basis */}
        {step >= 1 ? (
          <VLine from={{ x: 0, y: 0 }} to={e1} color={D3_COLORS.yellow} width={3.5} />
        ) : null}
        {step >= 4 ? (
          <VLine from={{ x: 0, y: 0 }} to={e2} color={D3_COLORS.yellow} width={3.5} />
        ) : null}
        {/* inputs — draggable */}
        <Handle
          v={v1}
          color={D3_COLORS.cyan}
          label="v₁"
          onDrag={setV1}
          svgRef={svgRef}
        />
        <Handle
          v={v2}
          color={D3_COLORS.magenta}
          label="v₂"
          onDrag={setV2}
          svgRef={svgRef}
        />
        {step >= 1 ? (
          <text
            x={sx(e1.x) + 8}
            y={sy(e1.y) + 14}
            fill={D3_COLORS.yellow}
            fontFamily="JetBrains Mono, monospace"
            fontSize={12}
          >
            e₁
          </text>
        ) : null}
        {step >= 4 ? (
          <text
            x={sx(e2.x) + 8}
            y={sy(e2.y) + 14}
            fill={D3_COLORS.yellow}
            fontFamily="JetBrains Mono, monospace"
            fontSize={12}
          >
            e₂
          </text>
        ) : null}
      </svg>
    </VizFrame>
  );
}

export default GramSchmidtDemo;
