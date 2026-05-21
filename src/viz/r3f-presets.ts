/**
 * R3F scene presets — single source of truth for the Cyberpunk 2077 look in
 * every 3D visualization. Lighting, materials, camera and the neon palette are
 * defined here so `viz/concepts/*` R3F scenes stay consistent.
 *
 * Mirrors the lighting rig + material choices of `mockups/eigenvalue-demo.html`.
 */

/** CP2077 neon palette as raw hex ints (Three.js wants numbers). */
export const NEON = {
  void0: 0x0a0a0f,
  void2: 0x12121a,
  void4: 0x2a2a3a,
  yellow: 0xfcee0a,
  cyan: 0x05d9e8,
  magenta: 0xff2a6d,
  clean: 0x00ff88,
} as const;

/** Same palette as CSS strings, for non-Three consumers. */
export const NEON_CSS = {
  void0: '#0A0A0F',
  void2: '#12121A',
  void4: '#2A2A3A',
  yellow: '#FCEE0A',
  cyan: '#05D9E8',
  magenta: '#FF2A6D',
  clean: '#00FF88',
  ink100: '#F5F5FA',
  ink500: '#A0A0B5',
} as const;

/** Canvas props — never pure black; the void background carries fog. */
export const sceneCanvasProps = {
  gl: { antialias: true, alpha: true, powerPreference: 'high-performance' as const },
  dpr: [1, 2] as [number, number],
};

/** Default camera framing for a unit-scale object at the origin. */
export const defaultCamera = {
  position: [3, 2, 4] as [number, number, number],
  fov: 50,
  near: 0.1,
  far: 100,
};

/**
 * Three-light rig: dim ambient + yellow key + cyan fill + magenta rim.
 * Returns plain descriptors so the consumer renders `<ambientLight>` etc.
 */
export const lightRig = {
  ambient: { color: 0x111133, intensity: 0.6 },
  key: {
    color: NEON.yellow,
    intensity: 0.65,
    position: [5, 10, 5] as [number, number, number],
  },
  fill: {
    color: NEON.cyan,
    intensity: 0.32,
    position: [-5, 3, -5] as [number, number, number],
  },
  rim: {
    color: NEON.magenta,
    intensity: 0.16,
    position: [0, -5, -3] as [number, number, number],
  },
};

/** Standard glowing-solid material params keyed by accent color. */
export function emissiveMaterial(emissive: number, intensity = 0.18) {
  return {
    color: NEON.void2,
    emissive,
    emissiveIntensity: intensity,
    roughness: 0.4,
    metalness: 0.3,
    transparent: true,
    opacity: 0.92,
  };
}

/** Fog params — fades far geometry into the void. */
export const sceneFog = { color: NEON.void0, near: 6, far: 16 };

/** OrbitControls params shared by every 3D viz. */
export const orbitControlsProps = {
  enableDamping: true,
  dampingFactor: 0.08,
  enablePan: false,
  minDistance: 2.5,
  maxDistance: 12,
};
