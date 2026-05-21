# QUANTUM // MATH-PREP

A local-only, browser-only **Cyberpunk 2077 HUD study console** for a 210-hour
quantum math prep plan. Single user, no auth, no backend — state persists to
`localStorage` under the key `qmp:v1`.

## Run

```sh
npm install
npm run dev       # dev server with HMR
npm run build     # static dist/
npm run preview   # serve dist for a smoke test
npm run test      # vitest
npm run lint      # biome check
npm run format    # biome format --write
```

The build is `file://`-compatible: `vite.config.ts` sets `base: './'` and the
app uses React Router in **hash mode** (`createHashRouter`). After `npm run
build`, open `dist/index.html` directly from disk and routing works. Bookmark
that file for daily 06:30 use.

## Structure

```
docs/            canonical plan (PLAN.md) + execution status (STATUS.md)
mockups/         Phase 0 HTML mockups + the shared.css design system
src/
  routes/        thin route entry points + the hash router
  shell/         persistent 4-panel HUD frame (TopBar/LeftRail/RightRail/...)
  stages/        domain feature components (setup, calibration, dashboard, ...)
  components/    reusable design-system components (hud, glyphs, primitives, math)
  viz/           interactive math visualizations (R3F, D3, Plotly)
  data/          hand-authored static content (never parsed at runtime)
  store/         Zustand store + persist + slices + migrations
  hooks/         shared React hooks
  lib/           pure utilities and derivations
  styles/        Tailwind base + design tokens + HUD keyframes + KaTeX overrides
  types/         shared TypeScript definitions
learningprojects/  where Phase 1+ deliverables ship
```

## Tech stack

React 18 + TypeScript + Vite + Tailwind CSS + Zustand + React Router (hash) +
KaTeX + framer-motion + Phosphor Icons. Visualization layer (route-lazy):
React Three Fiber + three, D3.js, plotly.js-basic-dist. Lint/format with
Biome. Tests with Vitest. Fonts self-hosted (Orbitron 700/900, JetBrains
Mono 400/500) — no CDN.

## Plan & status

The canonical specification is [`docs/PLAN.md`](./docs/PLAN.md). Execution
progress against it is tracked in [`docs/STATUS.md`](./docs/STATUS.md).
Project guidance for contributors is in [`CLAUDE.md`](./CLAUDE.md).
