/**
 * Ch 7 hero viz — the spectral theorem for self-adjoint operators.
 *
 * The user edits a symmetric (real self-adjoint) 2×2 operator A. The spectral
 * theorem guarantees: real eigenvalues and an orthonormal eigenbasis. The viz
 * draws A acting on the unit circle (always an axis-aligned-to-eigenbasis
 * ellipse) with the orthogonal eigenvectors highlighted, and proves the
 * eigenvalues are real with a closed-form readout.
 *
 * A `[ SYMMETRIC ]` toggle lets the user break self-adjointness to see the
 * eigenbasis stop being orthogonal — the theorem's hypothesis made visible.
 */
import { useMemo, useState } from 'react';
import { Slider } from '../../components/primitives/Slider';
import { VizFrame } from '../VizFrame';
import { D3_COLORS, worldScale } from '../d3-utils';

const SIZE = 420;
const DOMAIN = 4;
const { x: sx, y: sy } = worldScale(SIZE, DOMAIN);

interface Spectrum {
  /** Eigenvalues — `im` non-zero only when A is not self-adjoint. */
  l1: { re: number; im: number };
  l2: { re: number; im: number };
  /** Real eigenvectors (for the symmetric case). */
  v1: [number, number];
  v2: [number, number];
  realSpectrum: boolean;
}

/** Eigen-decomposition of a 2×2 real matrix [[a,b],[c,d]]. */
function spectrum(a: number, b: number, c: number, d: number): Spectrum {
  const tr = a + d;
  const det = a * d - b * c;
  const disc = tr * tr - 4 * det;
  if (disc >= 0) {
    const s = Math.sqrt(disc);
    const l1 = (tr + s) / 2;
    const l2 = (tr - s) / 2;
    const eig = (lam: number): [number, number] => {
      // (A - λI) v = 0
      if (Math.abs(b) > 1e-6) return norm2([lam - d, c]);
      if (Math.abs(c) > 1e-6) return norm2([b, lam - a]);
      return Math.abs(lam - a) < 1e-6 ? [1, 0] : [0, 1];
    };
    return {
      l1: { re: l1, im: 0 },
      l2: { re: l2, im: 0 },
      v1: eig(l1),
      v2: eig(l2),
      realSpectrum: true,
    };
  }
  const im = Math.sqrt(-disc) / 2;
  return {
    l1: { re: tr / 2, im },
    l2: { re: tr / 2, im: -im },
    v1: [1, 0],
    v2: [0, 1],
    realSpectrum: false,
  };
}

function norm2([x, y]: [number, number]): [number, number] {
  const n = Math.hypot(x, y) || 1;
  return [x / n, y / n];
}

export function SpectralTheoremDemo() {
  // symmetric: b == c. We expose a, d, and the off-diagonal s.
  const [a, setA] = useState(1.8);
  const [d, setD] = useState(0.9);
  const [s, setS] = useState(0.7);
  const [skew, setSkew] = useState(0); // breaks symmetry: c = s + skew, b = s - skew
  const [symmetric, setSymmetric] = useState(true);

  const b = symmetric ? s : s - skew;
  const c = symmetric ? s : s + skew;
  const spec = useMemo(() => spectrum(a, b, c, d), [a, b, c, d]);

  // image of unit circle under A
  const N = 48;
  const image: Array<[number, number]> = [];
  for (let i = 0; i < N; i += 1) {
    const t = (i / N) * Math.PI * 2;
    const x = Math.cos(t);
    const y = Math.sin(t);
    image.push([a * x + b * y, c * x + d * y]);
  }
  const polyPts = image.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ');

  const orthog = Math.abs(spec.v1[0] * spec.v2[0] + spec.v1[1] * spec.v2[1]);
  const ticks: number[] = [];
  for (let i = -DOMAIN; i <= DOMAIN; i += 1) ticks.push(i);

  const fmtEig = (l: { re: number; im: number }) =>
    Math.abs(l.im) < 1e-6
      ? l.re.toFixed(3)
      : `${l.re.toFixed(3)} ${l.im >= 0 ? '+' : '−'} ${Math.abs(l.im).toFixed(3)}i`;

  return (
    <VizFrame
      eyebrow="CH 7 · SPECTRAL THEOREM"
      caption="A self-adjoint operator has real eigenvalues and an orthonormal eigenbasis. Edit A; with [ SYMMETRIC ] on the eigenvectors stay orthogonal. Break symmetry to see the hypothesis fail."
      controls={
        <>
          <button
            type="button"
            onClick={() => setSymmetric((v) => !v)}
            aria-pressed={symmetric}
            className="self-start font-mono text-[10px] uppercase tracking-hud text-neon-cyan-500 hover:text-neon-cyan-400"
          >
            [ SELF-ADJOINT {symmetric ? 'ON' : 'OFF'} ]
          </button>
          <Slider
            label="a"
            value={a}
            min={-3}
            max={3}
            step={0.1}
            onChange={setA}
            display={a.toFixed(1)}
            tone="cyan"
          />
          <Slider
            label="d"
            value={d}
            min={-3}
            max={3}
            step={0.1}
            onChange={setD}
            display={d.toFixed(1)}
            tone="cyan"
          />
          <Slider
            label="s"
            value={s}
            min={-3}
            max={3}
            step={0.1}
            onChange={setS}
            display={s.toFixed(1)}
            tone="cyan"
          />
          {!symmetric ? (
            <Slider
              label="↯"
              value={skew}
              min={-2}
              max={2}
              step={0.1}
              onChange={setSkew}
              display={skew.toFixed(1)}
              tone="magenta"
            />
          ) : null}
          <div
            className="bg-void-3 p-3 font-mono text-xs text-ink-100 shadow-[inset_0_0_0_1px_#3A3A4E] [font-variant-numeric:tabular-nums_slashed-zero]"
            style={{
              clipPath:
                'polygon(4px 0,100% 0,100% calc(100% - 4px),calc(100% - 4px) 100%,0 100%,0 4px)',
            }}
          >
            <div className="text-ink-500">
              A = [{a.toFixed(1)} {b.toFixed(1)} ; {c.toFixed(1)} {d.toFixed(1)}]
            </div>
            <div
              className={
                spec.realSpectrum
                  ? 'mt-1 text-neon-yellow-500'
                  : 'mt-1 text-neon-magenta-500'
              }
            >
              λ₁ = {fmtEig(spec.l1)}
            </div>
            <div
              className={
                spec.realSpectrum ? 'text-neon-yellow-500' : 'text-neon-magenta-500'
              }
            >
              λ₂ = {fmtEig(spec.l2)}
            </div>
            <div className="mt-1 border-t border-dashed border-void-4 pt-1 text-ink-500">
              ⟨v₁,v₂⟩ = {orthog.toFixed(3)} ·{' '}
              {symmetric ? 'ORTHONORMAL EIGENBASIS' : 'BASIS NOT ORTHOGONAL'}
            </div>
          </div>
        </>
      }
    >
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width="100%"
        role="img"
        aria-label="Spectral theorem operator action"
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
        {/* unit circle ghost */}
        <circle
          cx={sx(0)}
          cy={sy(0)}
          r={sx(1) - sx(0)}
          fill="none"
          stroke={D3_COLORS.void5}
          strokeWidth={1}
          strokeDasharray="3 3"
        />
        {/* image ellipse */}
        <polygon
          points={polyPts}
          fill={D3_COLORS.cyan}
          fillOpacity={0.1}
          stroke={D3_COLORS.cyan}
          strokeWidth={2.5}
          style={{ filter: `drop-shadow(0 0 6px ${D3_COLORS.cyan})` }}
        />
        {/* eigenvectors scaled by eigenvalue */}
        {spec.realSpectrum ? (
          <>
            {(
              [
                [spec.v1, spec.l1.re, D3_COLORS.yellow],
                [spec.v2, spec.l2.re, D3_COLORS.magenta],
              ] as Array<[[number, number], number, string]>
            ).map(([v, lam, col]) => (
              <line
                key={col}
                x1={sx(-v[0] * Math.abs(lam))}
                y1={sy(-v[1] * Math.abs(lam))}
                x2={sx(v[0] * Math.abs(lam))}
                y2={sy(v[1] * Math.abs(lam))}
                stroke={col}
                strokeWidth={3}
                style={{ filter: `drop-shadow(0 0 5px ${col})` }}
              />
            ))}
          </>
        ) : (
          <text
            x={SIZE / 2}
            y={26}
            textAnchor="middle"
            fill={D3_COLORS.magenta}
            fontFamily="JetBrains Mono, monospace"
            fontSize={11}
          >
            COMPLEX SPECTRUM — NO REAL EIGENBASIS
          </text>
        )}
        <circle cx={sx(0)} cy={sy(0)} r={4} fill={D3_COLORS.ink100} />
      </svg>
    </VizFrame>
  );
}

export default SpectralTheoremDemo;
