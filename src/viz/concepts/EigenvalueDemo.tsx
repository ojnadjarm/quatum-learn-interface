/**
 * Ch 5 hero viz — 3D rotation matrix with a live analytic eigenvalue readout.
 *
 * R3F port of `mockups/eigenvalue-demo.html`. A unit cube is rotated about a
 * user-chosen axis by a user-chosen angle. The rotation axis is the real
 * eigenvector (eigenvalue 1); the other two eigenvalues are the complex pair
 * `cos θ ± i sin θ`. Eigenvalues are analytic — no numerical solver.
 *
 * Reduced motion: the endpoint-pulse and auto-rotate are gated on
 * `useReducedMotion`; orbit damping still settles but nothing loops.
 */
import { OrbitControls } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Slider } from '../../components/primitives/Slider';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { VizFrame } from '../VizFrame';
import {
  NEON,
  defaultCamera,
  emissiveMaterial,
  lightRig,
  orbitControlsProps,
  sceneCanvasProps,
  sceneFog,
} from '../r3f-presets';

interface AxisState {
  x: number;
  y: number;
  z: number;
  angleDeg: number;
}

function normalize(s: AxisState): [THREE.Vector3, number] {
  const n = Math.hypot(s.x, s.y, s.z);
  if (n < 1e-5) return [new THREE.Vector3(0, 1, 0), 0];
  return [new THREE.Vector3(s.x / n, s.y / n, s.z / n), n];
}

/** World axes — X yellow, Y cyan, Z magenta. */
function WorldAxes() {
  const axes: Array<[THREE.Vector3, number]> = [
    [new THREE.Vector3(1, 0, 0), NEON.yellow],
    [new THREE.Vector3(0, 1, 0), NEON.cyan],
    [new THREE.Vector3(0, 0, 1), NEON.magenta],
  ];
  return (
    <>
      {axes.map(([dir, color]) => {
        const pts = [new THREE.Vector3(0, 0, 0), dir.clone().multiplyScalar(1.5)];
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        return (
          <primitive
            key={color}
            object={
              new THREE.Line(
                geo,
                new THREE.LineBasicMaterial({
                  color,
                  transparent: true,
                  opacity: 0.55,
                }),
              )
            }
          />
        );
      })}
    </>
  );
}

/** The rotated unit cube + invariant eigenvector axis. */
function RotatingScene({ unit, theta }: { unit: THREE.Vector3; theta: number }) {
  const cubeRef = useRef<THREE.Group>(null);
  const endA = useRef<THREE.Mesh>(null);
  const endB = useRef<THREE.Mesh>(null);
  const reduced = useReducedMotion();

  const rotation = useMemo(() => {
    const m = new THREE.Matrix4().makeRotationAxis(unit, theta);
    return new THREE.Quaternion().setFromRotationMatrix(m);
  }, [unit, theta]);

  const LEN = 1.5;
  const a = unit.clone().multiplyScalar(-LEN);
  const b = unit.clone().multiplyScalar(LEN);
  const haloQuat = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), unit),
    [unit],
  );
  const axisGeo = useMemo(
    () => new THREE.BufferGeometry().setFromPoints([a, b]),
    [a, b],
  );

  useFrame((state) => {
    if (cubeRef.current) cubeRef.current.quaternion.copy(rotation);
    if (reduced) return;
    const p = 0.6 + 0.4 * (0.5 + 0.5 * Math.sin(state.clock.elapsedTime * 2.8));
    for (const ref of [endA, endB]) {
      const mat = ref.current?.material as THREE.MeshBasicMaterial | undefined;
      if (mat) mat.color.setRGB(p, p * 0.94, p * 0.04);
    }
  });

  return (
    <>
      <WorldAxes />
      {/* cube */}
      <group ref={cubeRef}>
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial {...emissiveMaterial(NEON.cyan, 0.15)} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(1, 1, 1)]} />
          <lineBasicMaterial color={NEON.magenta} transparent opacity={0.7} />
        </lineSegments>
      </group>
      {/* invariant eigenvector axis */}
      <primitive
        object={
          new THREE.Line(
            axisGeo,
            new THREE.LineBasicMaterial({
              color: NEON.yellow,
              transparent: true,
              opacity: 0.95,
            }),
          )
        }
      />
      <mesh quaternion={haloQuat}>
        <cylinderGeometry args={[0.014, 0.014, LEN * 2, 12, 1, true]} />
        <meshBasicMaterial
          color={NEON.yellow}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={endA} position={a}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color={NEON.yellow} />
      </mesh>
      <mesh ref={endB} position={b}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color={NEON.yellow} />
      </mesh>
      <gridHelper args={[4, 8, NEON.void4, NEON.void4]} position={[0, -1.01, 0]} />
    </>
  );
}

function fmtI(v: number): string {
  return `${v >= 0 ? '+' : '−'} ${Math.abs(v).toFixed(3)}i`;
}

export interface EigenvalueDemoProps {
  /** Standalone route uses a taller canvas; embedded tab uses the default. */
  height?: number;
}

export function EigenvalueDemo({ height = 420 }: EigenvalueDemoProps) {
  const [s, setS] = useState<AxisState>({ x: 0.4, y: 0.8, z: 0.3, angleDeg: 47.3 });
  const [unit, norm] = useMemo(() => normalize(s), [s]);
  const theta = (s.angleDeg * Math.PI) / 180;
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);

  return (
    <VizFrame
      eyebrow="CH 5 · EIGENVALUES"
      caption="Every 3D rotation has a secret fixed axis — a line it does not move. That axis is an eigenvector; its eigenvalue is 1. The other two eigenvalues are the complex pair cos θ ± i sin θ."
      controls={
        <>
          <div className="font-mono text-[10px] uppercase tracking-hud text-neon-magenta-500">
            ROTATION AXIS · VECTOR ∈ R³
          </div>
          <Slider
            label="X"
            value={s.x}
            min={-1}
            max={1}
            onChange={(x) => setS((p) => ({ ...p, x }))}
            display={s.x.toFixed(2)}
            tone="magenta"
          />
          <Slider
            label="Y"
            value={s.y}
            min={-1}
            max={1}
            onChange={(y) => setS((p) => ({ ...p, y }))}
            display={s.y.toFixed(2)}
            tone="magenta"
          />
          <Slider
            label="Z"
            value={s.z}
            min={-1}
            max={1}
            onChange={(z) => setS((p) => ({ ...p, z }))}
            display={s.z.toFixed(2)}
            tone="magenta"
          />
          <div className="font-mono text-[10px] uppercase tracking-hud text-ink-500">
            ‖axis‖ = {norm.toFixed(2)} · AUTO-NORMALIZED
          </div>
          <Slider
            label="θ"
            value={s.angleDeg}
            min={0}
            max={360}
            step={0.5}
            onChange={(angleDeg) => setS((p) => ({ ...p, angleDeg }))}
            display={`${s.angleDeg.toFixed(1)}°`}
            tone="yellow"
          />
          {/* eigenvalue readout */}
          <div
            className="bg-void-3 p-3 shadow-[inset_0_0_0_1px_rgba(5,217,232,0.30)]"
            style={{
              clipPath:
                'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)',
            }}
          >
            <div className="mb-2 font-mono text-[10px] uppercase tracking-hud text-neon-cyan-500">
              EIGENVALUES OF R · SPEC(R)
            </div>
            <div className="flex flex-col gap-1 font-mono text-xs [font-variant-numeric:tabular-nums_slashed-zero]">
              <div className="flex justify-between bg-[rgba(252,238,10,0.06)] px-2 py-1 text-neon-yellow-500 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.40)]">
                <span>λ₁</span>
                <span>= 1.000 + 0.000i</span>
                <span className="text-[9px]">FIXED AXIS</span>
              </div>
              <div className="flex justify-between px-2 py-1 text-ink-100">
                <span className="text-neon-cyan-500">λ₂</span>
                <span>
                  = {cosT.toFixed(3)} {fmtI(sinT)}
                </span>
                <span className="text-[9px] text-ink-500">ROT PLANE</span>
              </div>
              <div className="flex justify-between px-2 py-1 text-ink-100">
                <span className="text-neon-cyan-500">λ₃</span>
                <span>
                  = {cosT.toFixed(3)} {fmtI(-sinT)}
                </span>
                <span className="text-[9px] text-ink-500">ROT PLANE</span>
              </div>
            </div>
            <div className="mt-2 border-t border-dashed border-void-4 pt-2 font-mono text-[10px] uppercase tracking-hud-wide text-ink-500">
              det(R) = <span className="text-neon-yellow-500">1.000</span> · R Rᵀ = I ·
              R ∈ SO(3)
            </div>
          </div>
        </>
      }
    >
      <div style={{ height }}>
        <Canvas
          {...sceneCanvasProps}
          camera={defaultCamera}
          onCreated={({ scene }) => {
            scene.background = new THREE.Color(NEON.void0);
            scene.fog = new THREE.Fog(sceneFog.color, sceneFog.near, sceneFog.far);
          }}
        >
          <ambientLight
            color={lightRig.ambient.color}
            intensity={lightRig.ambient.intensity}
          />
          <directionalLight
            color={lightRig.key.color}
            intensity={lightRig.key.intensity}
            position={lightRig.key.position}
          />
          <directionalLight
            color={lightRig.fill.color}
            intensity={lightRig.fill.intensity}
            position={lightRig.fill.position}
          />
          <directionalLight
            color={lightRig.rim.color}
            intensity={lightRig.rim.intensity}
            position={lightRig.rim.position}
          />
          <RotatingScene unit={unit} theta={theta} />
          <OrbitControls {...orbitControlsProps} />
        </Canvas>
      </div>
    </VizFrame>
  );
}

export default EigenvalueDemo;
