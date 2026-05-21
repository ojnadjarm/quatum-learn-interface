# Quantum Math Prep — Web App MVP Plan

## Context

The user is executing a 210-hour quantum math study plan (`quantum-math-prep.md` in their Obsidian vault) that's load-bearing for a UB Master's application and broader career trajectory. The plan was recently reframed from week/timeline structure to section/stage structure. They now want a **local-only web app** to host the plan — not a task tracker, but a Cyberpunk-2077-HUD-aesthetic study console that fights their established failure mode (the "click-and-leave" pattern: concept clicks → boredom → project abandoned).

The MVP is **Section 0** (Setup + Calibration, bundled) so they can start studying. Phases 1–4 + Pre-Master Ramp are scoped as **locked previews** in the MVP, to be unlocked after MVP approval. The app is the orchestration layer; actual deliverables (notebooks, proofs, the Phase 3 simulator) ship to a `learningprojects/` subfolder.

The user is the orchestrator's only audience: single user, daily 06:30 use, half-awake when interacting, terminal-affine, hates clutter. The aesthetic must be uncompromising Cyberpunk 2077 (vibrant yellow + magenta + cyan on dark void, angular panels, glitch effects, holographic HUD), and every math concept that admits a visual representation must get one — interactive, not static.

This plan synthesizes outputs from one Phase 1 inventory agent (ui-ux-pro-max repo + plan-content extraction) and three Phase 2 design agents (Design System, Architecture, UX/Flows), reconciled with four rounds of user clarification.

---

## Decisions locked (across all clarification rounds)

| Decision | Choice | Source |
|---|---|---|
| MVP scope | Setup + Calibration bundled + locked-preview shell | Round 1 |
| Deployment | Local static site, browser-only (localStorage) | Round 1 |
| Plan content | Hand-authored separately (no markdown parsing) | Round 1 |
| Aesthetic anchor | Cyberpunk 2077 (vibrant neon HUD: yellow/magenta/cyan) | Round 2 |
| Immersion | HUD-style atmospheric (motion subtle, no sound by default) | Round 2 |
| Icons | Curated icon library (Phosphor) themed with neon-glow | Round 2 |
| No emoji or HTML basic icons | Custom-themed SVG glyphs throughout | Round 1 |
| App path | `/home/onadjar/projects/quatumlearning/quantum-math-prep/` | Round 3 |
| `learningprojects/` role | Subfolder where Phase deliverables ship | Round 3 |
| Status glyphs | **Hybrid: hex frame + distinctive symbols (▶/≡/╳), colors green/yellow/red** | Round 4 |
| Visualizations | **First-class: every concept gets an interactive viz where feasible** | Round 4 |
| Ship Queue | **In MVP** | Round 4 |
| Phase codenames | **Plain names** (LA MASTERY, LA → QUANTUM, BRIDGE, DEPTH, RAMP) | Round 4 |

---

## MVP scope

### In

1. **Persistent HUD shell** — TopBar (clock + active stage), LeftRail (section nav), RightRail (The Contract + Two Engines), BottomStatusBar (current Implementation Intention). Never re-renders between routes.
2. **Dashboard** — landing route. ActiveStageHero (single primary action), Implementation Intention card, Status Log preview, Phase Roadmap with locked previews, Ship Queue strip when non-empty.
3. **Setup view** — 5 admin tasks with done-when criteria, evidence-required logging, SEAL gate that requires a paragraph + external link to advance.
4. **Calibration Overview** — 4-step protocol launchpad with locked/active/sealed states.
5. **Calibration Session (per chapter)** — timer (90 min), KaTeX-rendered exercise, hex-bracketed status glyphs (Clean / Hold / Fail), live tally, keyboard-first (`1`/`2`/`3` to tag), pause, note, exit-confirm. **Each Axler chapter ships with a hero interactive visualization** (see Visualization Framework below).
6. **Calibration Report** — auto-categorization (Solid/Rusted/Gap per chapter, overall verdict), Phase 1 treatment recommendation, export buttons, SEAL gate (paragraph + commit SHA / post URL) to unlock Phase 1.
7. **Implementation Intention editor** — modal with structured if-then template, preview, history.
8. **Status Log view** — chronological entries (SEALED / LOGGED / EVENT), filter, export, editable paragraphs.
9. **Ship Queue mechanic** — `▴ THIS CLICKED` toggle in session notes; queued items appear on Dashboard with `[SHIP]` button that opens a pre-filled post composer (markdown + tweet-shaped variants).
10. **Locked Phase previews** — 5 cards (Phase 1–4 + Ramp) on Dashboard, expandable into modals showing stage map + hook. Plain names.
11. **Visualization framework** — see dedicated section.
12. **Cyberpunk 2077 design system** — full token system, three custom HUD glyphs, chamfered panels, corner brackets, scan-line overlay (toggleable), glitch transitions on state changes.
13. **Accessibility baseline** — WCAG AA contrast, keyboard navigation, `prefers-reduced-motion` fallbacks, color+shape+label triple-coding for status.

### Out (deferred to Phase 1+)

- Screenshot/image uploads on Setup evidence (URL or text only in MVP)
- Spaced-repetition review queue (interleaved-review session skeleton present; full algorithm later)
- GitHub API auto-fetch of commits as auto-log entries
- WebAssembly quantum simulator embedded (Phase 3 capstone, not MVP)
- Stage-scoped Implementation Intentions (single active IF/THEN with history in MVP)
- Service worker / PWA
- Export to PDF / print stylesheet
- Multi-user, auth, sync

---

## Tech stack

| Layer | Choice | Justification |
|---|---|---|
| Framework | **React 18.3 + TypeScript 5.5** | Component reuse for HUD primitives; mature ecosystem for KaTeX, R3F, Plotly |
| Build | **Vite 5.x** | Sub-second HMR, ESM-native, static `dist/` output |
| Styling | **Tailwind CSS 3.4 + CSS variables** | Utility speed; CSS vars carry palette to non-Tailwind SVG/Canvas |
| State | **Zustand 4.5** with `persist` middleware | Tiny, localStorage built-in, slice pattern |
| Math typography | **KaTeX 0.16** via `react-katex` 3.0 | Synchronous, dark-mode trivial, no JS eval |
| 3D visualizations | **React Three Fiber + drei + three** | Bloch sphere, eigenvector rotation, complex operator viz |
| 2D math viz | **D3.js 7.x** (wrapped in React components) | Vector spaces, matrix transformations, projections, Gram-Schmidt |
| Plotting | **Plotly.js (react-plotly.js)** with **dark-themed presets** | Function plots, eigenvalue spectra, calibration heatmaps |
| HUD animations | **framer-motion 11.x** | Glitch transitions, panel slides, ship-queue badge animations |
| Routing | **React Router 6.x** (hash mode, `createHashRouter`) | Works from `file://` AND deployed; bookmarkable deep links |
| Icons | **@phosphor-icons/react** + hand-authored SVG glyphs | Variable-weight strokes pair with Orbitron; custom HUD glyphs in `assets/glyphs/` |
| Fonts | **Self-hosted via `@fontsource`**: Orbitron 700/900, JetBrains Mono 400/500 | No CDN dependency at cold-start |
| Math input (later) | Defer to Phase 1 | Not needed for Calibration tagging |
| Lint/format | **Biome 1.8** | Single binary, single config, simplicity-first |
| Tests | **Vitest 2.x + @testing-library/react** | Shares Vite config |
| Package manager | **npm** (default) | No special needs |

**Bundle budget:** ~250 KB gzipped initial JS (React + Router + Zustand ≈ 50KB; framer-motion ≈ 20KB; Phosphor tree-shaken ≈ 5KB; app code ≈ 50KB; the rest is lazy). KaTeX, R3F, D3, Plotly are all **route-lazy-loaded** — they only ship with the Calibration route, not the Dashboard.

---

## Information architecture

```
QUANTUM.PREP // ROOT
│
├── [PERSISTENT SHELL] — never re-renders between routes
│   ├── TopBar           clock · operator id · current stage chip · session timer
│   ├── LeftRail         Setup · Calibration · Phase1..4 · Ramp · Log · Config
│   ├── RightRail        The Contract (4 bullets) + Two Engines reframe
│   └── BottomStatusBar  active Implementation Intention (click to edit)
│
├── [VIEW /] Dashboard
│   ├── ActiveStageHero          single primary action, keyboard-focused
│   ├── ImplementationIntention  prominent if-then card
│   ├── ShipQueue                visible only when non-empty
│   ├── StatusLogPreview         last 3 entries
│   └── PhaseRoadmap             5 locked previews
│
├── [VIEW /setup] Setup
│   └── Checklist: 5 task cards with evidence inputs and SEAL gate
│
├── [VIEW /calibration] Calibration
│   ├── Overview: 4-step protocol launchpad
│   ├── /calibration/session/:chapterId — blocking session view
│   └── /calibration/report — generated after step 4 closes; SEAL unlocks Phase 1
│
├── [VIEW /log] Status Log
│   └── chronological entries · filter · export
│
├── [VIEW /phases/:id] Phase Preview (locked in MVP)
│   └── read-only details + hook + locked banner
│
├── [MODAL] Implementation Intention Editor
├── [MODAL] Ship Composer (pre-filled post draft)
├── [MODAL] Session Exit Confirm
└── [MODAL] Locked Phase Expanded
```

---

## Design system (Cyberpunk 2077 HUD)

### Color tokens (primitive layer)

```
void.0  #0A0A0F   app background (NOT pure #000 — fails WCAG with neon)
void.1  #0E0E16   section background
void.2  #12121A   card surface
void.3  #1C1C2A   inset / muted
void.4  #2A2A3A   subtle border
void.5  #3A3A4E   strong border / divider

neon.yellow.500   #FCEE0A   signature CP2077 — primary action, current selection
neon.yellow.400   #FFF45A   hover/glow halo
neon.cyan.500     #05D9E8   info, links, focus rings (deliberately distinct from yellow)
neon.cyan.400     #3FE8F5
neon.magenta.500  #FF2A6D   secondary accent, active highlight, ship-queue
neon.magenta.400  #FF5A8C

status.clean.500  #00FF88   CLEAN glyph stroke
status.hold.500   #FCEE0A   HOLD glyph stroke (reuses yellow; disambiguated by shape)
status.fail.500   #FF3366   FAIL glyph stroke

ink.100  #F5F5FA   primary text on void (16.8:1 contrast)
ink.300  #E0E0E0   body text
ink.500  #A0A0B5   secondary / labels (6.1:1)
ink.700  #6E6E85   disabled (large-text only)
ink.900  #0A0A0F   text on filled neon (e.g. yellow button)
```

### Typography

- Pairing: **Orbitron 700/900** (headings only, uppercase, +0.06em letter-spacing) + **JetBrains Mono 400/500** (everything else including body, data, code).
- All numerical readouts use `font-variant-numeric: tabular-nums slashed-zero`.
- Self-hosted via `@fontsource/orbitron` and `@fontsource/jetbrains-mono`.
- Single-family-mono body is deliberate (terminal register); avoid mixing sans-mono pairings.

### The three status glyphs (hybrid hex + symbol)

Each is a 24×24 SVG, 2px stroke, with `filter: drop-shadow(0 0 4px <color@55%>)`. Hex outer frame is the CP2077 canonical motif; interior symbol carries shape distinction for triple-coding.

```
   CLEAN              HOLD              FAIL
  ┌──────┐          ┌──────┐          ┌──────┐
  │  ╱╲  │          │  ╱╲  │          │  ╱╲  │
  │ ╱  ╲ │          │ ╱  ╲ │          │ ╱  ╲ │
  │ │ ▶│ │          │ │≡ │ │          │ │╳ │ │
  │ ╲  ╱ │          │ ╲  ╱ │          │ ╲  ╱ │
  │  ╲╱  │          │  ╲╱  │          │  ╲╱  │
  └──────┘          └──────┘          └──────┘
   #00FF88           #FCEE0A           #FF3366
```

- **CLEAN**: hex + filled chevron right. Reads "go, cleared, next." `aria-label="Cleared"`.
- **HOLD**: hex + three horizontal bars. Reads "queued, paused, re-examine." `aria-label="Hold — needs review"`.
- **FAIL**: hex + X. Reads "blocked, failed, requires work." `aria-label="Failed — needs work"`.

All three: tap target ≥44×44, glitch-in animation (280ms, `steps(8)`) on click, `prefers-reduced-motion` fallback replaces glitch with 120ms opacity fade.

### HUD pattern primitives

- **Chamfered card**: `clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)` on `void.2` background, with inset 1px yellow @ 10% as faux border. Hover lifts inset to 35% + outer glow.
- **HUD corner brackets**: four absolutely-positioned `<span>` corners with `border-top` / `border-left` etc., 14×14, 2px yellow stroke. Variants `is-cyan` (info), `is-magenta` (active).
- **Scan-line overlay**: single `fixed inset-0 pointer-events-none z-60` div with `repeating-linear-gradient` (1px line, 3px pitch, 4% white), `mix-blend-mode: overlay`, drift animation 6s linear, flicker 2.8s ease-in-out. Toggleable via localStorage `fx.scanlines`. Respects `prefers-reduced-motion`.
- **Glitch transition**: `keyframes glitch` with translateX ±2px, hue-rotate ±12deg, 280ms `steps(8)`. Fires on: route change, status-glyph press, SEAL success. Never on hover, never on idle.
- **Neon pulse**: `boxShadow` oscillates between subtle and bold yellow glow over 1.8s. One pulsing element per screen max — the primary next-action CTA.
- **Holo-panel** (modals only): `backdrop-filter: blur(12px) saturate(1.2)`, `rgba(18,18,26,0.65)` bg. Max 2 simultaneous. Solid-color fallback when unsupported.
- **Segmented progress bar**: row of 10–20 `<span>` segments (12×4 px, 2px gap), filled `accent.primary` with subtle glow, empty `void.5`. Stagger-fill on update (80ms cascade).
- **Terminal prompt input**: `void.3` bg, void.5 border, mono font, cyan `>` prompt prefix (positioned absolute), cyan caret + glow border on focus.

### Tailwind config skeleton

Full skeleton (paste-ready) is captured in `/home/onadjar/.claude/plans/design-the-plan-to-toasty-raven.appendix-a-tailwind.txt` to be written during implementation. Highlights:
- `theme.extend.colors`: `void`, `neon`, `status`, `ink` namespaces (full tokens above).
- `fontFamily.display = ['Orbitron', ...]`, `fontFamily.mono = ['JetBrains Mono', ...]`.
- `boxShadow`: `glow-y`, `glow-y-bold`, `glow-c`, `glow-m`, `glow-clean`, `glow-fail`, `panel-inset`, `focus-ring`.
- `keyframes` and `animation`: `glitch`, `scan`, `flicker`, `pulse`, `caret`.
- `backgroundImage.scanlines`: repeating-linear-gradient.
- `safelist` for runtime-constructed glow classes (prevent purge stripping).
- `prefers-reduced-motion` override block in `globals.css` disables all animations.

### Microcopy register

Terse. Instrumental. Hacker-OS register. Active voice. No exclamations. No greetings. Examples:

| Bad | Good |
|---|---|
| "Welcome back, Oscar!" | `OPERATOR: O.N. // SYSTEM READY` |
| "You've completed 3 of 5 tasks" | `SETUP 03/05 ▰▰▰░░` |
| "Loading exercises…" | `FETCHING AXLER.CH5.EX[*]` |
| "Great job!" | `CLEAN. NEXT.` |
| "An error occurred" | `FAULT // RETRY?` |
| "Are you sure?" | `CONFIRM ABORT?` |

Status glyph labels are canonical: `CLEAN` / `HOLD` / `FAIL`.

---

## Visualization framework (load-bearing addition)

This is what distinguishes the app from a checkbox tracker. **Every math concept that admits a visual representation gets an interactive one.** Visualizations are first-class components — they live alongside the exercise prompt and react to user input where possible.

### Architecture

```
src/viz/
├── primitives/                  # reusable viz building blocks
│   ├── VectorArrow.tsx          # 2D vector with optional dragging (D3)
│   ├── BasisGrid.tsx            # 2D coordinate grid
│   ├── MatrixDisplay.tsx        # NxN matrix with editable entries
│   ├── BlochSphere.tsx          # 3D sphere with state vector (R3F)
│   ├── EigenAxis.tsx            # 3D fixed-axis visualization (R3F)
│   ├── ProjectionDiagram.tsx    # vector → subspace projection (D3)
│   ├── SVDCubes.tsx             # rotate-stretch-rotate animation (R3F)
│   ├── SpectrumPlot.tsx         # eigenvalue spectrum (Plotly)
│   ├── HeatMap.tsx              # 2D heatmap (Plotly)
│   └── SegmentedMeter.tsx       # HUD progress meter (SVG)
│
├── concepts/                    # per-concept hero visualizations
│   ├── VectorSpaceDemo.tsx      # Ch 1: vector addition, scaling, span
│   ├── BasisChangeDemo.tsx      # Ch 2: change-of-basis interactive
│   ├── LinearMapDemo.tsx        # Ch 3: matrix transforms a unit square
│   ├── EigenvalueDemo.tsx       # Ch 5: rotate matrix, see fixed axis
│   ├── GramSchmidtDemo.tsx      # Ch 6: step-by-step orthogonalization
│   ├── SpectralTheoremDemo.tsx  # Ch 7: Hermitian → diagonal real
│   └── SVDDemo.tsx              # Ch 7: image decomposition + reconstruction
│
└── plots/                       # dashboard plots
    ├── CalibrationHeatmap.tsx   # exercise-type × chapter accuracy
    ├── ProgressBullet.tsx       # per-chapter solid/rusted/gap distribution
    └── SessionHistogram.tsx     # time-per-exercise distribution
```

### Per-chapter hero visualization (Calibration MVP)

Each Axler chapter included in Calibration (1, 2, 3, 5, 6, 7) ships with **one interactive hero visualization** that loads beside the exercise list. The user can switch between "exercise tagging mode" and "concept exploration mode" without leaving the chapter. Spec per chapter:

| Chapter | Concept | Visualization | Interaction |
|---|---|---|---|
| Ch 1 | Vector spaces | Two 2D draggable vectors `u`, `v`; live display of `αu + βv` with sliders for `α`, `β` | Drag heads, slide scalars, toggle span overlay |
| Ch 2 | Finite-dim, basis | Standard basis `e1, e2` vs custom basis `b1, b2`; coordinate change of a point | Drag basis vectors, watch coordinates update |
| Ch 3 | Linear maps | Unit square (4 corner vectors) under matrix `M`; live display of det, rank | Edit 2×2 matrix entries, watch deformation |
| Ch 5 | Eigenvalues | 3D rotation matrix; eigenvectors highlighted; the fixed axis pulsates | Adjust rotation axis + angle, observe eigenvalue=1 invariance |
| Ch 6 | Inner products / Gram-Schmidt | Two vectors → projection → orthogonal pair, step-by-step | Drag inputs, scrub through steps |
| Ch 7 | Spectral theorem + SVD | Hermitian operator viz: arbitrary axes → orthonormal eigenbasis with real eigenvalues. SVD viz: image (or grid) decomposed as rotate-stretch-rotate | Toggle decomposition steps, edit operator |

These six are **MVP deliverables**. The framework supports adding more visualizations per phase later without architectural changes.

### Dashboard plots (MVP)

- **Calibration Heatmap** (when Calibration has any data): rows = chapters, cols = exercise sections (e.g., 1.A, 1.B, ...), cells colored by clean% (cyan → magenta gradient on dark void).
- **Progress Bullet**: per-stage horizontal bullet bars showing setup-tasks-logged, calibration-steps-closed, future-phases-locked.
- **Session Histogram** (when 3+ sessions exist): distribution of time-per-exercise to spot outliers.

### Plotly + R3F + D3 — dark-mode setup

All viz libraries themed to the cyberpunk palette:
- **Plotly**: custom theme JSON: `paper_bgcolor: '#0A0A0F'`, `plot_bgcolor: '#12121A'`, axis colors `ink.500`, primary trace `neon.cyan.500`, secondary `neon.magenta.500`, font `JetBrains Mono`. Stored at `src/viz/plotly-theme.ts`.
- **R3F**: scene background = transparent (canvas overlays void); ambient light + 2 directional lights; materials use `meshStandardMaterial` with `emissive` set to neon colors for glow; lines via `LineBasicMaterial` with glow shaders or post-processing bloom (lazy-loaded).
- **D3**: SVG-native, inherits CSS color vars. Axis paths use `void.5`; grid lines `void.4`; arrows/strokes neon colors. No D3 default styles — everything explicit.

### Interaction patterns

- **Draggable arrows / handles**: cyan glow on hover, magenta glow on drag-active. Snap-to-grid is opt-in (toggle button per viz).
- **Sliders**: terminal-style with neon thumb, value displayed in mono font next to the slider.
- **Matrix editors**: 2×2 or 3×3 grid of `void.3` text inputs; cyan caret; live value validation.
- **Step scrubbers** (for multi-step viz like Gram-Schmidt): segmented progress bar at bottom of viz; click any segment to jump; arrow keys to step.

### Loading & perf

- Viz components are `lazy()`-imported per concept. Calibration route imports `viz/concepts/*` lazily on chapter selection.
- R3F + drei + three together are ~250KB gzipped. Loaded once when the user enters ANY 3D-viz chapter, then cached.
- Plotly is ~1.2MB → use **plotly.js-basic-dist** (~400KB, all we need for line/bar/heatmap).
- D3 imports are surgical: `import { drag, scaleLinear, ... } from 'd3'` not the whole library.

---

## Data model

### Hand-authored content (compiled into the bundle)

```ts
// src/data/setupTasks.ts
export interface SetupTask {
  id: string;
  title: string;
  doneWhen: string;
  hint?: string;
  externalLink?: { label: string; url: string };
  order: number;
}
export const setupTasks: readonly SetupTask[] = [...]; // 5 entries

// src/data/calibrationProtocol.ts
export interface AxlerExercise {
  id: string;              // e.g. 'axler-1.B.3'
  label: string;           // '1.B.3'
  prompt: string;          // LaTeX-bearing string
  conceptIds?: string[];   // links into viz/concepts
  estimatedMinutes: number;
}
export interface AxlerChapter {
  id: string;              // 'ch-1', 'ch-5', etc.
  number: string;
  title: string;
  concept: string;
  heroVizId: string;       // which viz/concepts component to mount
  exercises: readonly AxlerExercise[];
}
export interface CalibrationStep {
  id: 'step-1' | 'step-2' | 'step-3' | 'step-4';
  order: 1 | 2 | 3 | 4;
  title: string;
  rationale: string;
  chapters?: readonly AxlerChapter[];  // steps 1-2
  binaryPrompt?: string;               // steps 3-4
  timeboxMinutes: number;
}
export const calibrationProtocol: readonly CalibrationStep[] = [...];

// src/data/planMeta.ts
export const planMeta = {
  totalHours: 210,
  contract: [...],          // 4 bullets
  engines: [engine1, engine2],
  whyThisMatters: [...],
  dailyWindow: { startHHmm: '06:30', durationMinutes: 90 },
};

// src/data/phases.ts
export interface PhaseMeta {
  id: 'phase-1' | 'phase-2' | 'phase-3' | 'phase-4' | 'ramp';
  number: 1 | 2 | 3 | 4 | null;
  name: string;             // PLAIN names: 'LA MASTERY', 'LA → QUANTUM', ...
  oneLiner: string;
  hours: number;
  prereqs: string[];
  deliverables: string[];
  hook: string;
  status: 'locked' | 'preview' | 'open';
}
export const phases: readonly PhaseMeta[] = [...]; // 5 entries
```

### User runtime state (persisted to localStorage `qmp:v1`)

```ts
interface RootState {
  // Setup
  setup: {
    tasks: Record<string, {
      complete: boolean;
      evidence?: string;
      completedAt?: string;
    }>;
    sealed?: { at: string; commit: string; postUrl?: string; paragraph: string };
  };

  // Calibration
  calibration: {
    verdicts: Record<string /*chapterId*/, Record<string /*exerciseId*/, 'clean' | 'hold' | 'fail' | null>>;
    notes: Record<string /*exerciseId*/, { text: string; clicked: boolean }>;
    sessionState?: {
      chapterId: string;
      currentExerciseIdx: number;
      timerRemainingMs: number;
      paused: boolean;
      startedAt: string;
    };
    binaryOutcomes: {
      'step-3'?: { reproduced: boolean; evidence: string; at: string };
      'step-4'?: { solved: boolean; evidence: string; at: string };
    };
    report?: {
      generatedAt: string;
      chapters: { id: string; status: 'solid' | 'rusted' | 'gap'; cleanPct: number; treatment: 'light' | 'full' | 'deep' }[];
      verdict: 'strong' | 'mixed' | 'weak';
      sealed?: { at: string; commit: string; postUrl?: string; paragraph: string };
    };
  };

  // Intention
  intention: {
    current?: { ifClause: string; thenClause: string; updatedAt: string };
    history: Array<{ ifClause: string; thenClause: string; setAt: string; supersededAt?: string }>;
  };

  // Ship Queue
  shipQueue: {
    items: Array<{
      id: string;
      exerciseId: string;
      chapterId: string;
      capturedAt: string;
      shipped?: { at: string; postUrl?: string };
    }>;
  };

  // Status Log
  log: {
    entries: Array<{
      id: string;
      type: 'sealed' | 'logged' | 'event';
      stage: string;
      date: string;
      summary: string;
      paragraph?: string;
      postUrl?: string;
      commit?: string;
      createdAt: string;
    }>;
  };

  // Settings
  settings: {
    scanlinesEnabled: boolean;
    reducedMotion: boolean;  // user override beyond OS pref
  };

  // Meta
  meta: {
    schemaVersion: number;
    firstOpenedAt: string;
    lastOpenedAt: string;
  };
}
```

**Persistence strategy:**
- Single Zustand store, single localStorage key `qmp:v1`.
- `persist` middleware writes on change with 100ms trailing debounce for typed fields (evidence, paragraphs, notes).
- `partialize: (state) => state` — persist everything in MVP. Quota ~5MB; expected usage <100KB.
- Migrations: `migrate(persisted, version)` in `src/store/migrations.ts`. MVP ships at version `1`.

**Derived (NOT persisted):**
- Calibration report categorization: `lib/derive.ts`'s `deriveReport(state.calibration)`.
- Setup progress percentage.
- Current stage ("setup", "calibration", or "phase-1").
- Next-action hint for ActiveStageHero.

---

## Anti-click-and-leave mechanics (load-bearing)

Each enforcement mechanism maps to a specific UI affordance:

1. **Deliverable = done** — the SEAL gate. Both Setup SEAL and Calibration Report SEAL require:
   - Non-empty `paragraph` (≥40 chars)
   - Non-empty `commit SHA` OR `post URL` (regex-validated as either)
   - Until both are entered, the next stage stays locked. The lock is visible on Dashboard and LeftRail.

2. **Click-as-ship-signal reframe** — the Ship Queue.
   - During a Calibration session, the `N` note overlay includes a `▴ THIS CLICKED` toggle.
   - When toggled ON, a first-time-only modal appears: `THIS CLICKED. NOTED. Click = green light, not finish. Ship it before you close it. [QUEUE SHIP]`.
   - The exercise is added to `shipQueue.items`.
   - The Dashboard shows a `SHIP QUEUE: N` strip with each item as a card. Each has a `[SHIP]` button opening the Ship Composer modal (pre-filled with exercise context, three copy buttons: markdown / tweet / HTML). User pastes the resulting post URL back to close the queue item.

3. **Interleaved-review sessions** — counter + auto-suggestion.
   - `lib/sessionCounter.ts` increments on every closed Calibration session.
   - On `count % 6 === 0`, the next Dashboard landing replaces ActiveStageHero with an Interleaved Review card: `INTERLEAVED REVIEW · 30min · re-tag without notes`.
   - Auto-selects 5–8 past exercises preferring `hold` and `fail` tags.
   - Can be deferred (logs the defer); two consecutive defers triggers a banner: `INTERLEAVE OWED · 2 deferred.`
   - MVP scope: skeleton + UI present. Full algorithm refinement deferred to Phase 1.

4. **Public log at stage cadence** — the Status Log + SEAL paragraph.
   - Every SEAL writes a `▣ SEALED` entry automatically.
   - Status Log view is always one click away (LeftRail).
   - Paragraph field is required on SEAL — no silent shipping.

---

## File structure

```
/home/onadjar/projects/quatumlearning/quantum-math-prep/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx
│   ├── App.tsx                        # router + persistent shell mount
│   │
│   ├── routes/
│   │   ├── DashboardRoute.tsx
│   │   ├── SetupRoute.tsx
│   │   ├── CalibrationRoute.tsx       # overview + session + report sub-routes
│   │   ├── LogRoute.tsx
│   │   └── PhaseRoute.tsx
│   │
│   ├── shell/
│   │   ├── AppShell.tsx               # 4-panel HUD frame
│   │   ├── TopBar.tsx
│   │   ├── LeftRail.tsx
│   │   ├── RightRail.tsx
│   │   ├── BottomStatusBar.tsx
│   │   └── ScanLineOverlay.tsx
│   │
│   ├── stages/
│   │   ├── setup/
│   │   │   ├── SetupChecklist.tsx
│   │   │   ├── SetupTaskCard.tsx
│   │   │   ├── SetupSealModal.tsx
│   │   │   └── useSetupActions.ts
│   │   ├── calibration/
│   │   │   ├── CalibrationOverview.tsx
│   │   │   ├── CalibrationSession.tsx
│   │   │   ├── ExerciseCard.tsx       # KaTeX render + viz embed
│   │   │   ├── StatusButtons.tsx      # the three hex glyphs
│   │   │   ├── SessionTimer.tsx
│   │   │   ├── SessionNoteOverlay.tsx # includes 'THIS CLICKED' toggle
│   │   │   ├── CalibrationReport.tsx
│   │   │   ├── CalibrationSealModal.tsx
│   │   │   └── useCalibrationActions.ts
│   │   ├── dashboard/
│   │   │   ├── ActiveStageHero.tsx
│   │   │   ├── ImplementationIntentionCard.tsx
│   │   │   ├── ShipQueueStrip.tsx
│   │   │   ├── StatusLogPreview.tsx
│   │   │   └── PhaseRoadmap.tsx
│   │   ├── log/
│   │   │   ├── StatusLogList.tsx
│   │   │   └── LogEntryEditModal.tsx
│   │   └── phases/
│   │       └── PhasePreviewCard.tsx
│   │
│   ├── components/
│   │   ├── hud/
│   │   │   ├── Panel.tsx              # chamfered card
│   │   │   ├── CornerBrackets.tsx
│   │   │   ├── GlitchText.tsx
│   │   │   ├── GlowButton.tsx
│   │   │   ├── HudHeader.tsx
│   │   │   ├── SegmentedProgress.tsx
│   │   │   └── TerminalInput.tsx
│   │   ├── glyphs/
│   │   │   ├── StatusGlyph.tsx        # CLEAN | HOLD | FAIL switcher
│   │   │   ├── CleanGlyph.tsx
│   │   │   ├── HoldGlyph.tsx
│   │   │   └── FailGlyph.tsx
│   │   ├── primitives/
│   │   │   ├── Modal.tsx
│   │   │   ├── Drawer.tsx
│   │   │   ├── Slider.tsx
│   │   │   └── Tabs.tsx
│   │   └── math/
│   │       ├── InlineMath.tsx         # KaTeX wrapper
│   │       └── BlockMath.tsx
│   │
│   ├── viz/
│   │   ├── plotly-theme.ts
│   │   ├── r3f-presets.ts
│   │   ├── d3-utils.ts
│   │   ├── primitives/                # see Viz Framework section
│   │   ├── concepts/                  # 6 hero visualizations for Calibration
│   │   └── plots/                     # dashboard plots
│   │
│   ├── data/
│   │   ├── setupTasks.ts
│   │   ├── calibrationProtocol.ts
│   │   ├── planMeta.ts
│   │   ├── phases.ts
│   │   ├── shipTemplates.ts           # post composer templates per stage
│   │   └── index.ts
│   │
│   ├── store/
│   │   ├── rootStore.ts
│   │   ├── slices/
│   │   │   ├── setupSlice.ts
│   │   │   ├── calibrationSlice.ts
│   │   │   ├── intentionSlice.ts
│   │   │   ├── shipQueueSlice.ts
│   │   │   ├── logSlice.ts
│   │   │   ├── settingsSlice.ts
│   │   │   └── metaSlice.ts
│   │   └── migrations.ts
│   │
│   ├── hooks/
│   │   ├── useHydrated.ts
│   │   ├── useKeyboardShortcut.ts
│   │   ├── useReducedMotion.ts
│   │   ├── useTimer.ts
│   │   └── useSessionPersistence.ts
│   │
│   ├── lib/
│   │   ├── derive.ts                  # pure derivations: report, progress, next-action
│   │   ├── sessionCounter.ts          # interleaved-review trigger logic
│   │   ├── ids.ts
│   │   ├── format.ts
│   │   ├── renderMath.tsx             # split prompt on $...$ delimiters
│   │   ├── validate.ts                # commit SHA / URL regex
│   │   └── debounce.ts
│   │
│   ├── styles/
│   │   ├── globals.css                # Tailwind + CSS vars + reduced-motion overrides
│   │   ├── fonts.css                  # @fontsource imports
│   │   ├── katex-overrides.css        # neon palette for KaTeX
│   │   └── hud.css                    # keyframes, chamfer utility class, scan-line, etc.
│   │
│   └── assets/
│       ├── glyphs/                    # custom SVG (status glyphs source files)
│       └── icons/                     # any other hand-drawn SVG (phase icons, etc.)
│
├── learningprojects/                  # SHIPPED DELIVERABLES (mostly empty in MVP)
│   ├── README.md                      # explains: this is where Phase 1+ artifacts ship
│   └── .gitkeep
│
├── index.html
├── tailwind.config.ts
├── postcss.config.js
├── biome.json
├── tsconfig.json
├── vite.config.ts                     # base: './' for file:// compat
├── package.json
├── CLAUDE.md                          # project guidance (see CLAUDE.md Update Plan)
└── README.md                          # how to run, structure, link to plan doc
```

---

## Implementation sequencing

Seven steps. **Step 0.0 happens first thing after plan-mode exit. Step 0 (mockups) is a hard approval gate** — no code is written until mockups are approved. Each subsequent phase ends with a working artifact the user can review before continuing.

### Implementation Step 0.0 — Persist the plan (first action after ExitPlanMode)

**Goal:** This planning document survives outside the transient `~/.claude/plans/` directory before any other work begins.

Actions in order:
1. `mkdir -p /home/onadjar/projects/quatumlearning/quantum-math-prep/docs/`
2. `cp /home/onadjar/.claude/plans/design-the-plan-to-toasty-raven.md /home/onadjar/projects/quatumlearning/quantum-math-prep/docs/PLAN.md`
3. Verify the copy by reading the new file.
4. From this point forward, the canonical plan path is `/home/onadjar/projects/quatumlearning/quantum-math-prep/docs/PLAN.md`. The `.claude/plans/` version is left in place as a no-touch backup; future edits to the plan happen on the project-folder copy.

**Artifact:** `docs/PLAN.md` exists at the canonical path before any mockup or code work begins.

### Implementation Phase 0 — Mockup approval gate (Designer Agent team)

**Goal:** Produce real HTML mockups the user can open in a browser to validate the cyberpunk aesthetic, layout, and microcopy before any React code is written. **Code phases (A–E) do NOT begin until the user explicitly approves the mockups.**

**Team composition (5 agents, 2 sequential rounds):**

**Round 0.1 — Lead Designer Agent (sequential, must finish before Round 0.2):**

Produces the foundation files at `/home/onadjar/projects/quatumlearning/mockups/`:

1. `shared.css` — full reusable stylesheet:
   - Google Fonts CDN imports (Orbitron 700/900 + JetBrains Mono 400/500)
   - CSS custom properties for the full palette (void.0-5, neon.yellow/cyan/magenta 300/400/500, status.clean/hold/fail 300/500, ink.100-900)
   - Type utilities (`.t-hero`, `.t-h1`, `.t-h2`, `.t-h3`, `.t-label`, `.t-body`, `.t-data`, `.t-micro`)
   - Component classes: `.panel` + chamfer variants, `.hud-frame` + corner brackets, `.scanlines`, `.glow-btn` + 3 variants, `.terminal-input`, `.segmented-bar`, `.glyph` + 3 status variants, `.status-pill` + 4 variants, `.kbd`, `.glitch-once`, `.neon-pulse`
   - Keyframes: `glitch`, `scan`, `flicker`, `pulse`, `caret`
   - `prefers-reduced-motion` override block
   - 1024px responsive scaffolding

2. `design-system.html` — "kitchen sink" reference page demonstrating every component, every color, every glyph at 24/48/96px, every button variant, panel variants, segmented bars at 0/33/67/100%, terminal input, status pills, glitch demo (hover-triggered), neon pulse demo, scanlines toggle.

3. `README.md` — what each file is, how to view, the three load-bearing constraints (no emoji, WCAG AA, prefers-reduced-motion), file inventory.

4. `components-spec.md` — class inventory table, verbatim copy-paste SVG markup for the three status glyphs, microcopy register guide (do-this/not-that table), composition rules (one `.neon-pulse` per screen, no `border-radius`, hex-frame vertex coordinates pinned).

**Round 0.2 — Screen Designer Agents (4 in parallel, after Round 0.1):**

Each agent reads `shared.css` + `components-spec.md` and produces one standalone HTML mockup linking `shared.css`. No drift from the design system.

5. `dashboard.html` (Dashboard Screen Designer)
   - Persistent shell (TopBar with clock, LeftRail with section nav, RightRail with The Contract + Two Engines, BottomStatusBar with Implementation Intention)
   - ActiveStageHero (single primary action — `⏵RESUME Ch 6` style)
   - Implementation Intention card with `[EDIT]` affordance
   - Ship Queue strip (show 2 items)
   - Status Log preview (last 3 entries)
   - Phase Roadmap (5 locked cards — LA MASTERY, LA → QUANTUM, BRIDGE, DEPTH, RAMP)
   - Scanline overlay active
   - Microcopy: terse hacker-OS register

6. `calibration-session.html` (Calibration Session Screen Designer)
   - Active session for Axler Ch 5
   - Timer at 47:12 / 90:00 (mono numbers, segmented progress)
   - Live tally (CLEAN: 4 · HOLD: 2 · FAIL: 1)
   - Exercise card with **real KaTeX-styled math** (use KaTeX CDN: `https://cdn.jsdelivr.net/npm/katex@0.16.0/dist/katex.min.css` + `katex.min.js` + auto-render)
   - Three status buttons (Clean / Hold / Fail) using the hex-bracketed glyphs at large size
   - Keyboard hint row (`[1]` `[2]` `[3]` `[N]` `[P]` `[Esc]`)
   - Notes overlay sample with `▴ THIS CLICKED` toggle visible
   - Side panel: "CONCEPT" tab (with a static screenshot/diagram placeholder for the hero viz — actual interactive viz in Round 0.3 below)
   - "Exit session" confirm modal mock at top of file (toggled via small dev-only switch)

7. `setup-and-report.html` (Setup + Report Screen Designer — bundled)
   - Top half: Setup Checklist (5 tasks with done-when criteria, evidence inputs, status pills, SEAL banner at bottom)
   - Bottom half: Calibration Report (categorization table per chapter, overall verdict, Phase 1 treatment recommendations, export buttons row, SEAL paragraph + commit-SHA input, `[SEAL & UNLOCK P1]` button)
   - Ship Composer modal mock (toggled via small dev-only switch)
   - All microcopy in hacker-OS register

8. `eigenvalue-demo.html` (3D Visualization Designer)
   - Standalone interactive R3F-style demo using **three.js via CDN** (`https://unpkg.com/three@0.160.0/build/three.module.js` and OrbitControls)
   - 3D scene: a unit cube + a colored rotation axis (eigenvector with eigenvalue=1)
   - Two sliders: rotation axis (3D vector) + rotation angle
   - Live readout panel showing computed eigenvalues
   - Cube rotates around the chosen axis on slider change; axis itself pulses (neon glow)
   - HUD chrome: corner brackets, scanlines, segmented controls
   - Proves the visualization framework can carry the cyberpunk identity into actual 3D math

**Approval gate (HARD STOP after Round 0.2):**

User opens the four mockup files in a browser. Reviews. Approves OR requests changes. **Implementation Phases A–E do not start until the user explicitly approves.** Iteration loop: user lists requested changes, Screen Designer agents revise the relevant files, user re-reviews.

**Artifacts delivered at end of Phase 0:** 8 files in `/home/onadjar/projects/quatumlearning/mockups/`. Total expected size <500 KB. No node_modules, no build step — pure HTML+CSS+CDN JS.

### Implementation Phase A — Bootstrap (no UI yet)

**Goal:** Project scaffolded, dev server runs, blank routes navigate, design tokens defined.

- `npm create vite@latest quantum-math-prep -- --template react-ts` at the chosen path
- Install: `tailwindcss postcss autoprefixer biome zustand react-router-dom @phosphor-icons/react react-katex katex @fontsource/orbitron @fontsource/jetbrains-mono framer-motion`
- Defer-install (route-lazy): `react-three react-three-fiber drei three d3 plotly.js-basic-dist react-plotly.js`
- Configure `tailwind.config.ts` with full token system (paste skeleton)
- Configure `vite.config.ts` with `base: './'` and chunk splitting
- Configure `biome.json`
- Write `globals.css`, `fonts.css`, `hud.css`, `katex-overrides.css`
- Replace `CLADUE.md` typo with proper `CLAUDE.md` at project root (see CLAUDE.md Update Plan)
- Create `learningprojects/README.md` explaining its role
- Skeleton routes: 5 empty routes mounted, hash router working from both `npm run dev` and built `dist/index.html`

**Artifact:** Open `dist/index.html` directly, navigate between 5 blank-but-styled routes. Cyberpunk color palette visible in TopBar mock.

### Implementation Phase B — Shell + design system primitives

**Goal:** The 4-panel HUD shell works, design primitives (Panel, CornerBrackets, GlowButton, status glyphs) ship, scanline overlay toggles.

- `src/shell/AppShell.tsx` with TopBar/LeftRail/RightRail/BottomStatusBar — wired but partial-stub content
- `src/components/hud/*` — Panel, CornerBrackets, GlowButton, GlitchText, SegmentedProgress, TerminalInput
- `src/components/glyphs/*` — the three SVG status glyphs (production-ready)
- `src/components/primitives/Modal.tsx`
- ScanLineOverlay with localStorage toggle
- Settings slice with `scanlinesEnabled`, `reducedMotion`
- Hydration gate (boot sequence splash)
- Implementation Intention modal (functional — saves to store)

**Artifact:** Dashboard renders the persistent shell with mock data. Visually feels like the chosen aesthetic. Status glyphs render in a sample card. Modal opens. Toggle scanlines on/off.

### Implementation Phase C — Setup MVP

**Goal:** Setup section is fully functional, including SEAL gate.

- `src/data/setupTasks.ts` — 5 tasks transcribed from the plan doc
- `src/store/slices/setupSlice.ts`
- `src/stages/setup/*` — SetupChecklist, SetupTaskCard with state machine (open / logged / sealed), SetupSealModal
- `src/lib/validate.ts` — commit SHA + URL validation
- Status Log auto-write on SEAL
- Dashboard's ActiveStageHero detects Setup state and shows correct primary action
- Microcopy review pass against the register guide

**Artifact:** User can complete all 5 Setup tasks, seal Setup, see Calibration unlock. Status log has one entry.

### Implementation Phase D — Calibration MVP (without visualizations)

**Goal:** Calibration protocol works end-to-end — overview, sessions, tagging, report, SEAL.

- `src/data/calibrationProtocol.ts` — 4 steps, Axler chapters and exercise prompts transcribed (LaTeX strings)
- `src/store/slices/calibrationSlice.ts` + `shipQueueSlice.ts` + `logSlice.ts`
- `src/stages/calibration/*` — Overview, Session (with timer, note overlay including THIS CLICKED toggle), Report
- `src/lib/derive.ts` — calibration report categorization
- `src/lib/renderMath.tsx` — KaTeX inline/block splitter
- `src/components/math/*` wrappers
- `src/hooks/useTimer.ts`, `useSessionPersistence.ts`, `useKeyboardShortcut.ts`
- Ship Composer modal with three copy buttons (markdown / tweet / HTML)
- Ship Queue strip on Dashboard
- Session exit-confirm modal
- All keyboard shortcuts: `1`/`2`/`3` tag+advance, `←`/`→` nav, `P` pause, `N` note, `Esc` exit, `g d`/`g s`/`g c`/`g l` global nav, `e` edit intention, `?` cheat sheet
- Interleaved-review counter + Dashboard Hero swap on `count % 6 === 0`

**Artifact:** User can run a full Calibration session, tag exercises, hit `▴ THIS CLICKED`, see ship queue populate, exit/resume sessions, complete all 4 steps, see Report generate, SEAL it (writes log entry, "unlocks" Phase 1 which still shows locked-preview).

### Implementation Phase E — Visualizations + plots

**Goal:** The differentiating layer — interactive math viz across MVP scope.

- `src/viz/plotly-theme.ts`, `r3f-presets.ts`, `d3-utils.ts`
- `src/viz/primitives/*` — 10 reusable building blocks
- `src/viz/concepts/*` — 6 chapter-hero visualizations:
  1. VectorSpaceDemo (Ch 1) — D3, 2D draggable vectors with α/β sliders
  2. BasisChangeDemo (Ch 2) — D3, basis switching with coord-update overlay
  3. LinearMapDemo (Ch 3) — D3, editable 2×2 matrix transforming unit square + live det/rank readout
  4. EigenvalueDemo (Ch 5) — R3F, 3D rotation with eigenvector highlight + fixed-axis pulse
  5. GramSchmidtDemo (Ch 6) — D3, step scrubber through orthogonalization
  6. SpectralTheoremDemo + SVDDemo (Ch 7) — R3F + D3 hybrid: Hermitian → real-eigenbasis, SVD as rotate-stretch-rotate on a grid/image
- `src/viz/plots/*` — Calibration Heatmap, Progress Bullet, Session Histogram for Dashboard
- ExerciseCard integration: tabs between "EXERCISE" view (KaTeX prompt + tag buttons) and "CONCEPT" view (hero viz)
- Lazy-loading verified — Dashboard cold-start stays <500ms; viz bundles only load on demand

**Artifact:** MVP complete. User can study with the app at 06:30, tag exercises, explore concepts via interactive viz, ship clicks, seal Calibration, see Phase 1 preview-but-locked. **This is the MVP delivery for user approval.**

---

## CLAUDE.md update plan

Currently the file at `/home/onadjar/projects/quatumlearning/CLADUE.md` (note the typo) contains generic LLM behavioral guidelines (think before coding, simplicity first, surgical changes, goal-driven). Two things happen during Implementation Phase A:

1. **Move the file** from `/home/onadjar/projects/quatumlearning/CLADUE.md` to `/home/onadjar/projects/quatumlearning/quantum-math-prep/CLAUDE.md` (renamed correctly).
2. **Replace its content** with project-specific guidance, preserving the spirit of the originals in a final section.

Proposed new content for `quantum-math-prep/CLAUDE.md`:

```markdown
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
```

---

## Verification plan

After Implementation Phase E completes:

### Smoke test (manual, ~5 minutes)

1. Open `dist/index.html` directly via `file://`. Bookmark it.
2. Verify Cyberpunk aesthetic loads (Orbitron heading, JetBrains Mono body, dark void background, neon accents, scanline overlay, no FOUC).
3. Navigate all 5 routes via LeftRail.
4. Open Implementation Intention editor, set an IF/THEN, verify it appears in BottomStatusBar and Dashboard.
5. Go to Setup, complete 1 task with URL evidence, then SEAL with paragraph + URL. Verify Status Log gets an entry. Verify Calibration unlocks.
6. Go to Calibration, start Step 1 (Axler Ch 1). Verify:
   - Timer starts at 90:00 and counts down.
   - Exercise prompt renders LaTeX via KaTeX.
   - Hero visualization mounts and is interactive.
   - Press `1` to tag Clean → glitch animation fires, advances to next exercise.
   - Press `N` to open note overlay, toggle `▴ THIS CLICKED`, save.
   - Reload page mid-session → session resumes with same exercise index + remaining timer.
   - Press `Esc`, confirm exit, return to Calibration Overview.
7. Verify Ship Queue strip appears on Dashboard with one item. Click `[SHIP]`, copy markdown, paste URL back, queue item closes.
8. Complete remaining Calibration steps quickly (most exercises = Hold). Verify Report generates with mixed verdict. SEAL with paragraph + URL. Verify Phase 1 card transitions from `LOCKED` to `LOCKED-PENDING` to... still locked (Phase 1 unlock requires explicit user approval after MVP review per the user's MVP-gate instruction).

### Visualization test (~10 minutes)

For each of the 6 chapter visualizations:
- Mount the concept, interact with it (drag, edit, scrub).
- Verify dark theme, neon strokes, glow effects.
- Verify accessibility: tab to controls, keyboard interaction works.
- Profile load time: cold-load Calibration route should be <800ms; viz mount should be <300ms.

### Accessibility audit

- Lighthouse contrast check: all body text passes AA (target AAA where possible).
- Keyboard-only walkthrough: complete the smoke test above without touching mouse.
- Toggle OS `prefers-reduced-motion`: verify scanlines, glitch, pulse all disable.
- VoiceOver / NVDA spot-check on Dashboard and Calibration Session: status glyphs announce as labeled words.

### Performance budget verification

- Lighthouse run on production build: TTI <500ms, FCP <300ms.
- Initial JS bundle gzipped <250KB (verify with `vite-plugin-bundle-visualizer`).
- Calibration route lazy bundle <500KB gzipped (KaTeX + R3F + D3 + Plotly together).

### Regression check (state persistence)

- Complete Setup + half of Calibration.
- Clear browser cache (NOT localStorage) → reload → verify state intact.
- Export state from devtools (`JSON.stringify(JSON.parse(localStorage.getItem('qmp:v1')))`), wipe localStorage, paste back → verify state restored.
- Confirm schema-version migration framework runs (set version to 0 manually, reload, verify migration to 1 runs cleanly).

### What "approved MVP" looks like

User can: (a) open the app at 06:30 daily, (b) complete Setup with real evidence, (c) run real Calibration sessions on real Axler exercises with the hero visualizations actually informing the work, (d) seal Calibration with a real ship paragraph, (e) see Phase 1 ready-but-locked-pending-user-approval. The aesthetic doesn't slow them down. The anti-click-and-leave mechanics feel like infrastructure, not friction. They want to use it.

---

## Critical files to create

The MVP touches no existing source files (it's a greenfield project at the chosen path). The following are the architecturally load-bearing files — start here, validate the design, then build outward:

- `/home/onadjar/projects/quatumlearning/quantum-math-prep/tailwind.config.ts` — design tokens (without this, the cyberpunk theme silently breaks in production via Tailwind purge)
- `/home/onadjar/projects/quatumlearning/quantum-math-prep/src/styles/globals.css` — chamfer utility, scanlines, prefers-reduced-motion fallbacks, CSS vars for non-Tailwind viz
- `/home/onadjar/projects/quatumlearning/quantum-math-prep/src/store/rootStore.ts` — single source of truth for all persisted state
- `/home/onadjar/projects/quatumlearning/quantum-math-prep/src/data/calibrationProtocol.ts` — hand-authored Axler content; defines exercise + concept shape used everywhere downstream
- `/home/onadjar/projects/quatumlearning/quantum-math-prep/src/shell/AppShell.tsx` — the 4-panel persistent frame; defines what "the app feels like"
- `/home/onadjar/projects/quatumlearning/quantum-math-prep/src/components/glyphs/StatusGlyph.tsx` — the three load-bearing status glyphs
- `/home/onadjar/projects/quatumlearning/quantum-math-prep/src/stages/calibration/CalibrationSession.tsx` — the most interaction-dense screen; proves the design end-to-end
- `/home/onadjar/projects/quatumlearning/quantum-math-prep/src/viz/concepts/EigenvalueDemo.tsx` — the most architecturally-significant viz (R3F + interactive controls + state integration); building this first validates the viz framework

---

## Open items the user may want to override

1. **Long-paused session resume policy.** If user opens a session and closes the laptop for 18+ hours, on reload should the timer (a) resume where it was, (b) reset to 90:00 with a "RESUMED COLD" banner, or (c) prompt? Default chosen: **(b) reset with banner**. Override on review.

2. **Setup Task 04 evidence input.** Calendar blocks are naturally screenshot-shaped, but MVP only supports text/URL evidence (image upload deferred). Default: **text/URL only**. If unsatisfactory, IndexedDB blob support is ~4 hours of additional implementation effort.

3. **Interleaved-review session selection algorithm.** Auto-selects 5–8 past exercises preferring `hold` + `fail` tags. **No user curation in MVP** (auto-only). User can override post-MVP if the auto-selection feels off.

4. **Phase 1 unlock policy.** The Calibration SEAL technically unlocks Phase 1 in the data model, but per the user's "MVP = Section 0 only, then explicit approval for the rest" instruction, the LeftRail will display Phase 1 as **`LOCKED PENDING APPROVAL`** even after SEAL until the user manually flips a settings flag. Built into MVP.

5. **Ship Composer post templates.** MVP ships one template per stage (Setup SEAL, Calibration SEAL) authored in `src/data/shipTemplates.ts`. If user wants per-platform templates (Twitter vs Mastodon vs LinkedIn), add them post-MVP.

6. **Math input.** The user is currently the *consumer* of math (reading exercises). Calibration doesn't require typing math (just tagging + free-text notes). MathQuill / KaTeX-input deferred to Phase 1 when proof-writing starts. Confirmed by user's "MVP = Section 0 so I can start studying" framing.
