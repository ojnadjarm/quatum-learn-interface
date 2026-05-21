/**
 * Ch 7 hero viz — singular value decomposition as rotate-stretch-rotate.
 *
 * A unit-circle disc of sample points is transformed by M = U Σ Vᵀ. The step
 * scrubber shows each factor in turn: Vᵀ rotates, Σ stretches along axes, U
 * rotates again. The 2×2 SVD is computed analytically (closed form for the
 * symmetric eigenproblem of MᵀM).
 */
import { useMemo, useState } from 'react';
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

/** Closed-form 2×2 SVD: returns rotation angles θ (Vᵀ), φ (U) and σ₁, σ₂. */
function svd2(m: M2) {
  const { a, b, c, d } = m;
  const e = (a + d) / 2;
  const f = (a - d) / 2;
  const g = (c + b) / 2;
  const h = (c - b) / 2;
  const q = Math.hypot(e, h);
  const r = Math.hypot(f, g);
  const sx1 = q + r;
  const sx2 = q - r;
  const a1 = Math.atan2(g, f);
  const a2 = Math.atan2(h, e);
  const theta = (a2 - a1) / 2;
  const phi = (a2 + a1) / 2;
  return { sigma1: sx1, sigma2: Math.abs(sx2), theta, phi };
}

function rot(angle: number, x: number, y: number): [number, number] {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [c * x - s * y, s * x + c * y];
}

export function SVDDemo() {
  const [m, setM] = useState<M2>({ a: 1.4, b: 0.9, c: 0.2, d: 1.1 });
  const [step, setStep] = useState(3);
  const { sigma1, sigma2, theta, phi } = useMemo(() => svd2(m), [m]);

  // sample circle
  const N = 48;
  const circle: Array<[number, number]> = [];
  for (let i = 0; i < N; i += 1) {
    const t = (i / N) * Math.PI * 2;
    circle.push([Math.cos(t), Math.sin(t)]);
  }

  // step 0 input · 1 after Vᵀ · 2 after ΣVᵀ · 3 after UΣVᵀ
  const transform = (x: number, y: number): [number, number] => {
    if (step === 0) return [x, y];
    let [px, py] = rot(-theta, x, y); // Vᵀ
    if (step === 1) return [px, py];
    px *= sigma1;
    py *= sigma2;
    if (step === 2) return [px, py];
    return rot(phi, px, py); // U
  };

  const pts = circle.map(([x, y]) => transform(x, y));
  const polyPts = pts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ');

  const STEP_LABELS = [
    'INPUT · UNIT CIRCLE',
    'Vᵀ · ROTATE',
    'Σ · STRETCH',
    'U · ROTATE → M',
  ] as const;
  const ticks: number[] = [];
  for (let i = -DOMAIN; i <= DOMAIN; i += 1) ticks.push(i);

  const Entry = ({ k, label }: { k: keyof M2; label: string }) => (
    <Slider
      label={label}
      value={m[k]}
      min={-2.5}
      max={2.5}
      step={0.1}
      onChange={(v) => setM((p) => ({ ...p, [k]: v }))}
      display={m[k].toFixed(1)}
      tone="cyan"
    />
  );

  return (
    <VizFrame
      eyebrow="CH 7 · SVD"
      caption="Every linear map factors as M = U Σ Vᵀ: rotate, stretch along axes by the singular values, rotate again. Scrub the steps to watch the unit circle become an ellipse."
      controls={
        <>
          <div className="font-mono text-[10px] uppercase tracking-hud text-neon-cyan-500">
            MATRIX M · 2×2
          </div>
          <Entry k="a" label="a" />
          <Entry k="b" label="b" />
          <Entry k="c" label="c" />
          <Entry k="d" label="d" />
          <div className="flex gap-[3px]" aria-label="SVD step scrubber">
            {STEP_LABELS.map((s, i) => (
              <button
                key={s}
                type="button"
                aria-label={`Step ${i + 1}: ${s}`}
                aria-current={i === step}
                onClick={() => setStep(i)}
                className="h-[18px] flex-1"
                style={{
                  background: i <= step ? D3_COLORS.magenta : D3_COLORS.void4,
                  boxShadow: i === step ? `0 0 8px ${D3_COLORS.magenta}` : 'none',
                }}
              />
            ))}
          </div>
          <div
            className="bg-void-3 p-3 font-mono text-xs text-ink-100 shadow-[inset_0_0_0_1px_#3A3A4E] [font-variant-numeric:tabular-nums_slashed-zero]"
            style={{
              clipPath:
                'polygon(4px 0,100% 0,100% calc(100% - 4px),calc(100% - 4px) 100%,0 100%,0 4px)',
            }}
          >
            <div className="text-neon-magenta-500">{STEP_LABELS[step]}</div>
            <div className="mt-1 text-neon-yellow-500">σ₁ = {sigma1.toFixed(3)}</div>
            <div className="text-neon-yellow-500">σ₂ = {sigma2.toFixed(3)}</div>
            <div className="mt-1 border-t border-dashed border-void-4 pt-1 text-ink-500">
              cond(M) = σ₁/σ₂ = {(sigma1 / (sigma2 || 1e-9)).toFixed(2)}
            </div>
          </div>
        </>
      }
    >
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width="100%"
        role="img"
        aria-label="SVD rotate-stretch-rotate"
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
        {/* ghost unit circle */}
        <polygon
          points={circle.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')}
          fill="none"
          stroke={D3_COLORS.void5}
          strokeWidth={1}
          strokeDasharray="3 3"
        />
        <polygon
          points={polyPts}
          fill={D3_COLORS.cyan}
          fillOpacity={0.12}
          stroke={D3_COLORS.cyan}
          strokeWidth={2.5}
          style={{ filter: `drop-shadow(0 0 6px ${D3_COLORS.cyan})` }}
        />
        {/* singular-direction axes after stretch */}
        {step >= 2 ? (
          <>
            {(() => {
              const e1 =
                step === 2 ? ([sigma1, 0] as [number, number]) : rot(phi, sigma1, 0);
              const e2 =
                step === 2 ? ([0, sigma2] as [number, number]) : rot(phi, 0, sigma2);
              return (
                <>
                  <line
                    x1={sx(0)}
                    y1={sy(0)}
                    x2={sx(e1[0])}
                    y2={sy(e1[1])}
                    stroke={D3_COLORS.yellow}
                    strokeWidth={3}
                  />
                  <line
                    x1={sx(0)}
                    y1={sy(0)}
                    x2={sx(e2[0])}
                    y2={sy(e2[1])}
                    stroke={D3_COLORS.magenta}
                    strokeWidth={3}
                  />
                </>
              );
            })()}
          </>
        ) : null}
        <circle cx={sx(0)} cy={sy(0)} r={4} fill={D3_COLORS.ink100} />
      </svg>
    </VizFrame>
  );
}

export default SVDDemo;
