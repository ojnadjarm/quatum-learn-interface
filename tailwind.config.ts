import type { Config } from 'tailwindcss';

/**
 * Cyberpunk 2077 HUD design tokens.
 * Ported from mockups/shared.css — that file and PLAN.md § "Design system" are
 * the source of truth. Token values mirror the CSS custom properties so that
 * non-Tailwind surfaces (SVG, Canvas, viz libs) can read the same palette.
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          0: '#0A0A0F',
          1: '#0E0E16',
          2: '#12121A',
          3: '#1C1C2A',
          4: '#2A2A3A',
          5: '#3A3A4E',
        },
        neon: {
          'yellow-300': '#FFF89A',
          'yellow-400': '#FFF45A',
          'yellow-500': '#FCEE0A',
          'cyan-300': '#7FF1FA',
          'cyan-400': '#3FE8F5',
          'cyan-500': '#05D9E8',
          'magenta-300': '#FF8AB1',
          'magenta-400': '#FF5A8C',
          'magenta-500': '#FF2A6D',
        },
        status: {
          'clean-300': '#66FFB8',
          'clean-500': '#00FF88',
          'hold-300': '#FFF89A',
          'hold-500': '#FCEE0A',
          'fail-300': '#FF7A99',
          'fail-500': '#FF3366',
        },
        ink: {
          100: '#F5F5FA',
          300: '#E0E0E0',
          500: '#A0A0B5',
          700: '#6E6E85',
          900: '#0A0A0F',
        },
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        mono: [
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      spacing: {
        // Mirrors --space-* tokens from shared.css.
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        8: '32px',
        10: '40px',
        12: '48px',
      },
      letterSpacing: {
        hud: '0.06em',
        'hud-wide': '0.12em',
      },
      boxShadow: {
        'glow-y': '0 0 16px rgba(252,238,10,0.55)',
        'glow-y-soft': '0 0 8px rgba(252,238,10,0.30)',
        'glow-y-bold': '0 0 22px rgba(252,238,10,0.85)',
        'glow-c': '0 0 14px rgba(5,217,232,0.55)',
        'glow-c-soft': '0 0 8px rgba(5,217,232,0.30)',
        'glow-m': '0 0 14px rgba(255,42,109,0.55)',
        'glow-m-soft': '0 0 8px rgba(255,42,109,0.30)',
        'glow-clean': '0 0 12px rgba(0,255,136,0.55)',
        'glow-hold': '0 0 12px rgba(252,238,10,0.55)',
        'glow-fail': '0 0 12px rgba(255,51,102,0.55)',
        'panel-inset': 'inset 0 0 0 1px rgba(252,238,10,0.10)',
        'panel-inset-strong': 'inset 0 0 0 1px rgba(252,238,10,0.35)',
        'panel-inset-cyan': 'inset 0 0 0 1px rgba(5,217,232,0.18)',
        'panel-inset-magenta': 'inset 0 0 0 1px rgba(255,42,109,0.18)',
        'focus-ring': '0 0 0 2px #05D9E8, 0 0 14px rgba(5,217,232,0.55)',
      },
      backgroundImage: {
        scanlines:
          'repeating-linear-gradient(to bottom, rgba(255,255,255,0.04) 0, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 3px)',
      },
      transitionTimingFunction: {
        'hud-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        glitch: {
          '0%': { transform: 'translateX(0)', filter: 'hue-rotate(0deg)' },
          '20%': { transform: 'translateX(-2px)', filter: 'hue-rotate(-12deg)' },
          '40%': { transform: 'translateX(2px)', filter: 'hue-rotate(8deg)' },
          '60%': { transform: 'translateX(-1px)', filter: 'hue-rotate(-6deg)' },
          '80%': { transform: 'translateX(1px)', filter: 'hue-rotate(12deg)' },
          '100%': { transform: 'translateX(0)', filter: 'hue-rotate(0deg)' },
        },
        scan: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 100vh' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '18%': { opacity: '0.88' },
          '22%': { opacity: '1' },
          '47%': { opacity: '0.92' },
          '53%': { opacity: '1' },
          '82%': { opacity: '0.84' },
          '88%': { opacity: '1' },
        },
        pulse: {
          '0%, 100%': {
            boxShadow: 'inset 0 0 0 1px #FCEE0A, 0 0 6px rgba(252,238,10,0.30)',
          },
          '50%': {
            boxShadow: 'inset 0 0 0 1px #FCEE0A, 0 0 22px rgba(252,238,10,0.85)',
          },
        },
        caret: {
          '0%': { opacity: '1' },
          '50%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        glitch: 'glitch 280ms steps(8, end) 1',
        scan: 'scan 6s linear infinite',
        flicker: 'flicker 2.8s ease-in-out infinite',
        pulse: 'pulse 1.8s ease-in-out infinite',
        caret: 'caret 900ms steps(1) infinite',
      },
    },
  },
  // Runtime-constructed glow / status classes — keep them from being purged.
  safelist: [
    'shadow-glow-y',
    'shadow-glow-y-bold',
    'shadow-glow-c',
    'shadow-glow-m',
    'shadow-glow-clean',
    'shadow-glow-hold',
    'shadow-glow-fail',
    'animate-glitch',
    'animate-pulse',
    { pattern: /(text|bg|border)-(neon|status|void|ink)-/ },
  ],
  plugins: [],
};

export default config;
