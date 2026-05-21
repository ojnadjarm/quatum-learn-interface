# CLAUDE.md — Quantum Math Prep

Web app supporting a 210-hour quantum math study plan. Single user, local-only, Cyberpunk 2077 HUD aesthetic. MVP scope: Setup + Calibration sections of the plan. Source plan: `/mnt/c/Users/Oscar/obsidian-vault/Projects/quantum-math-prep.md`.

## Project structure

- `src/shell/` — persistent 4-panel HUD frame (TopBar, LeftRail, RightRail, BottomStatusBar). Never re-renders between routes.
- `src/routes/` — thin route entry points.
- `src/stages/{setup,calibration,dashboard,log,phases}/` — domain-grouped feature components.
- `src/components/{hud,glyphs,primitives,math}/` — reusable design-system components.
- `src/viz/{primitives,concepts,plots}/` — interactive math visualizations (R3F, D3, Plotly).
- `src/data/` — hand-authored static content (setup tasks, Axler exercises, plan meta, phases). Never parsed from external markdown at runtime.
- `src/store/` — Zustand store with `persist` middleware. Single localStorage key `qmp:v1`.
- `src/lib/` — pure utilities and derivations (calibration report, validation, math splitter).
- `src/styles/` — Tailwind config, globals, fonts, KaTeX overrides, HUD keyframes.
- `learningprojects/` — sibling folder where Phase 1+ deliverables ship as the user works.

## Tech stack

React 18 + TypeScript + Vite + Tailwind + Zustand + React Router (hash mode) + KaTeX + framer-motion + Phosphor Icons. Visualization: R3F + three, D3.js, plotly.js-basic-dist. Lint/format: Biome. Tests: Vitest + Testing Library. Self-hosted fonts: Orbitron 700/900 + JetBrains Mono 400/500.

## Run

```
npm run dev      # dev server with HMR
npm run build    # static dist/
npm run preview  # serve dist for smoke test
npm run test
npm run lint
```

Hash routing (`createHashRouter`) is intentional — the app must work when opening `dist/index.html` directly via `file://`. Bookmark `file:///path/to/dist/index.html` for daily 06:30 use.

## Design system (source of truth: `tailwind.config.ts` + `src/styles/`)

- **Aesthetic:** Cyberpunk 2077 HUD. Yellow (`#FCEE0A`) primary, cyan (`#05D9E8`) info/focus, magenta (`#FF2A6D`) accent. Background `#0A0A0F` (NOT pure black — fails WCAG with neon). All cards chamfered, never rounded. Corner brackets on important panels. Scan-line overlay toggleable.
- **Typography:** Orbitron uppercase for headings only; JetBrains Mono everywhere else. All numbers `tabular-nums slashed-zero`.
- **Status glyphs:** hex frame + symbol (▶ CLEAN green / ≡ HOLD yellow / ╳ FAIL red). Shape + color + label = triple-coded. Custom SVG, not icon library.
- **Icons:** Phosphor Icons themed with neon-glow `drop-shadow`. NEVER use emoji or basic HTML icons.
- **Motion:** subtle, single-pass, never loop except active timers and caret blink. Always respects `prefers-reduced-motion`.

## Microcopy register

Terse. Instrumental. Hacker-OS. Active voice. No exclamations. No greetings.

- `SYSTEM READY` not "Welcome back"
- `SETUP 03/05` not "3 of 5 tasks complete"
- `CLEAN. NEXT.` not "Great job!"
- `FAULT // RETRY?` not "An error occurred"

## Anti-click-and-leave: load-bearing

This app exists to fight a specific failure mode: concept clicks → boredom → project abandonment. Four mechanisms are non-negotiable:

1. **SEAL gates** require paragraph + commit/post URL before advancing.
2. **Ship Queue** — `▴ THIS CLICKED` toggle in session notes surfaces in Dashboard Ship Queue with `[SHIP]` button.
3. **Interleaved review** — every 6 sessions, Dashboard Hero swaps to mixed-chapter review.
4. **Status Log** — auto-written on SEAL, full paragraph required, always one click away.

Do not weaken these. They are the product.

## State persistence

Single Zustand store, single localStorage key `qmp:v1`. Migrations in `src/store/migrations.ts`. Schema version is `1` at MVP. Bump and add migration step on breaking shape changes.

## Visualization framework

Every Axler chapter has a hero interactive viz (`src/viz/concepts/{Chapter}Demo.tsx`). Each is `lazy()`-imported per chapter, themed to the neon palette via `plotly-theme.ts` / `r3f-presets.ts` / `d3-utils.ts`. Adding a new visualization: add to `viz/concepts/`, reference `heroVizId` in `data/calibrationProtocol.ts`. No store changes needed.

## Coding guidelines (preserved from original)

- **Think before coding.** State assumptions explicitly. If uncertain, ask. Don't pick silently between multiple interpretations.
- **Simplicity first.** Minimum code that solves the problem. No speculative abstractions. No features beyond what was asked.
- **Surgical changes.** Touch only what you must. Don't refactor adjacent code or "improve" things unrelated to the task.
- **Goal-driven.** Define success criteria. Verify each step before moving on. "Make it work" is not a goal; "test passes" is.

## What NOT to do

- Don't parse the markdown plan document at runtime. Content is hand-authored in `src/data/`.
- Don't add emoji or basic HTML icons. Phosphor + custom SVG only.
- Don't use pure `#000` as background. WCAG fails with neon.
- Don't add auth, multi-user, or cloud sync. Single user, local-only, by design.
- Don't weaken SEAL gates or Ship Queue. They are the product.
- Don't loop animations except for the session timer and terminal caret.
- Don't theme KaTeX math glyphs to Orbitron — math typography needs proper serifs.
