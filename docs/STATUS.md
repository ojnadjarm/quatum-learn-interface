# Quantum Math Prep — Status

> Living checkpoint of execution against [PLAN.md](./PLAN.md). Update at each phase boundary.

## Current state: Phase E (Visualizations & plots) — complete · MVP COMPLETE

**As of 2026-05-21.** Phase 0 mockups signed off. Phases A–E complete and verified. The MVP is delivered.

### Phase E — Visualizations & plots ✓ (2026-05-21)

Theming files authored: `viz/r3f-presets.ts` (CP2077 light rig, emissive material, camera, fog, orbit-controls presets + NEON palette), `viz/d3-utils.ts` (neon palette, `worldScale`, axis/grid strokes, drag-state colors — surgical `d3-scale` import only), `viz/plotly-theme.ts` (`plotlyLayout()`, neon colorway, config). 6 concept viz built: `EigenvalueDemo` (R3F 3D rotation, live analytic eigenvalue spectrum λ₁=1, λ₂/₃=cosθ±isinθ, reduced-motion-gated pulse), `VectorSpaceDemo`/`BasisChangeDemo`/`LinearMapDemo`/`GramSchmidtDemo`/`SpectralTheoremDemo`/`SVDDemo` (SVG+d3-utils — draggable vectors, editable matrices, step scrubbers). Shared `VizFrame` chrome. 3 Plotly plots: `CalibrationHeatmap`, `ProgressBullet`, `SessionHistogram` via a lazy `PlotlyChart` wrapper (`react-plotly.js/factory` + `plotly.js-basic-dist`). `Tabs` + `Slider` primitives wired (themed; `.neon-range` CSS added to `hud.css`). `ExerciseCard` gained the `[ CONCEPT ]` tab that `lazy()`-loads the chapter's `heroVizId` viz via `viz/conceptRegistry.ts`. `CalibrationReport` CSS-grid heatmap replaced with the lazy Plotly `CalibrationHeatmap` (same `verdicts` contract). `EigenvalueDemoRoute` wired to the standalone R3F demo. `DashboardPlots` added to the Dashboard, gated on calibration data existing.

**Verified:** `tsc -b` clean (strict) · `biome check` 0 errors / 120 files · `npm run build` ~8s · `vite preview` + Playwright — `[ CONCEPT ]` tab loads the right viz (EigenvalueDemo for Ch 5, VectorSpaceDemo for Ch 1) and is interactive; θ slider updates the eigenvalue readout exactly (θ=120° → λ₂=-0.500+0.866i); standalone `/eigenvalue-demo` route renders the R3F scene; Report heatmap renders as a Plotly cell grid; Dashboard plots render (bullet + histogram + heatmap); 0 console errors. **Lazy-load verified:** on the cold Dashboard paint the network requests are only `index`/`react`/`katex`/css/fonts — `three`/`d3`/`plotly` are absent and load strictly when a viz mounts.

**Deviations:** (1) `CalibrationHeatmap` renders as a Plotly `scatter` square-marker grid, not a `heatmap` trace — `plotly.js-basic-dist` does not bundle the `heatmap` trace type. The marker grid gives the identical cell-grid read. (2) `vite.config.ts` `manualChunks` switched from object-form to function-form and `modulePreload` disabled — the object form let the `three` chunk absorb the shared `__vitePreload` helper, dragging `three` onto the Dashboard cold-start; `three`/`d3`/`plotly` are now left to Vite's automatic dynamic-import splitting. (3) `SessionHistogram` plots the per-chapter tag distribution (CLEAN/HOLD/FAIL stacked) rather than time-per-exercise — the MVP store captures no per-exercise wall-clock time; the tag distribution serves the same outlier-spotting purpose with real data. (4) Added `viz/VizFrame.tsx`, `viz/conceptRegistry.ts`, `viz/plots/PlotlyChart.tsx`, `stages/dashboard/DashboardPlots.tsx` (composition helpers, additive — not in PLAN's tree). The `viz/primitives/*` stubs were not needed — the concept viz are self-contained and the shared chrome lives in `VizFrame`.

---

## Prior state: Phase D (Calibration MVP + Dashboard) — complete

**As of 2026-05-20.** Phase 0 mockups signed off. Phases A, B, C, D complete and verified.

### Phase D — Calibration MVP + Dashboard ✓ (2026-05-20)

`data/calibrationProtocol.ts` authored — 4-step protocol, 6 Axler chapters (1,2,3,5,6,7) × 3 hand-typed exercises each (TeX strings, `\( \)` delimiters), `heroVizId` per chapter for Phase E. `data/shipTemplates.ts` — one template per stage with `{{TOKEN}}` substitution + `fillTemplate`. `data/phases.ts` — 5 locked-phase entries. `calibrationSlice` + `shipQueueSlice` gained full action sets (tag/untag/note/clicked/session/binary/report/seal/interleave; enqueue/dequeue/markShipped). `CalibrationState` extended with `closedSessionCount` + `interleaveDeferrals`. `deriveReport` implemented — categorizes tagged exercises into SOLID(≥75%)/RUSTED(40-74%)/GAP(<40%) → light/full/deep treatment + strong/mixed/weak verdict; `deriveCalibrationProgress` added. `renderMath` implemented (splits `\(\)`/`$$`/`$` → InlineMath/BlockMath). Hooks: `useTimer` (countdown, onTick fires post-commit), `useKeyboardShortcut`. Calibration stages built: Overview (4-step launchpad), Session (keyboard-first: 1/2/3 tag+advance, U undo, S clicked, N note, P pause, ?/F, ←/→, Esc exit modal), Report (verdict panel + treatment table + CSS-grid heatmap + SEAL gate), SealModal, ExerciseCard, StatusButtons, SessionTimer, SessionNoteOverlay. Dashboard stages built: ActiveStageHero (interleaved-review swap at 6 sessions), ImplementationIntentionCard, ShipQueueStrip + ShipComposerModal, StatusLogPreview, PhaseRoadmap. All RoutePlaceholder stubs replaced. `validate.ts` gained shared `sealGateReason`.

**Verified:** `tsc -b` clean (strict) · `biome check` 0 errors / 116 files · `npm run build` ~8s · `vite preview` + Playwright — from sealed-Setup: session renders KaTeX, keyboard 1/2/3 tags + advances, U undoes (→ null), S enqueues to Ship Queue, exit modal Esc→STAY (modal closes, stays in session), EXIT routes to overview + closes session; Report categorizes (CH1 SOLID 100%, CH7 GAP 0%, verdict WEAK, correct treatment); Report SEAL hard-disabled until paragraph≥40 + commit valid, enables + pulses when valid; on SEAL → report.sealed set + sealed log entry + stage→phase-1; Dashboard shows PHASE 1 hero, sealed log entry, 1 neon-pulse; Ship Composer pre-fills draft, CONFIRM SHIPPED closes item + writes logged entry; interleaved review triggers at closedSessionCount=6 (Hero swaps to MIXED REVIEW), DEFER increments counter; state persists across reload.

**Deviations from PLAN.md / mockups:** none material. `deriveReport` takes `verdicts` (not the whole `CalibrationState`) — avoids a setReport→memo render loop. Ship Composer placed at `stages/dashboard/ShipComposerModal.tsx` (PLAN lists it as `[MODAL]` with no dedicated file). Calibration session draws timer in the meta strip; the persistent TopBar also shows `sessionState.timerRemainingMs`. Report draft is persisted to the store inside `onSeal` (not a draft effect) so `report` only writes on SEAL.

### Phase C — Setup MVP ✓ (2026-05-20)

`data/setupTasks.ts` authored — 5 hand-typed `SetupTask` entries (transcribed from PLAN.md "Setup view" + the source plan's "Setup — not study" table); Task 05 (QOSF) carries `deferrable: true`. `SetupState` extended with a `SetupTaskState` (`status: 'logged' | 'deferred'`, `evidence?`, `completedAt`). `setupSlice` actions added: `logSetupTask` / `deferSetupTask` / `reopenSetupTask` / `sealSetup`. `logSlice` action added: `appendLogEntry(entry)` (assigns `id`+`createdAt`, prepends). `lib/derive.ts` gained `deriveSetupProgress` (DEFERRED counts as done). Setup stages built: `SetupChecklist` (header + 5-card stack + SEAL-gate footer), `SetupTaskCard` (OPEN/LOGGED/DEFERRED tri-state, evidence-capture terminal input, `[ SKIP FOR NOW ]`, `[ EDIT ]` reopen), `SetupSealModal` (evidence summary + commit/URL + paragraph, hard-disabled gate with magenta validation line), `useSetupActions` hook. `SetupRoute` placeholder replaced with `<SetupChecklist/>`. Empty/first-run (0/5) renders Task 01 elevated with `START HERE` + sole `pulse`; SEAL panel locked. On SEAL: `setup.sealed` flips (→ `deriveStage` unlocks Calibration) + a `sealed` Status Log entry auto-writes with the full paragraph.

**Verified:** `tsc -b` clean (strict) · `biome check` 0 errors / 115 files · `npm run build` ~7s · `vite preview` + Playwright full flow — 0/5 empty state correct; logged tasks 01–04, deferred 05 → header `05/05`, Task 05 `▽ DEFERRED`; SEAL modal gate stayed disabled with correct reason strings (`PARAGRAPH ≥ 40 CHARS · COMMIT SHA OR URL`, then `(9/40)`), enabled + pulsed only when paragraph ≥40 + commit present; on SEAL → `setup.sealed` set, 1 `sealed` log entry written with paragraph, stage chip flipped to CALIBRATION; state persisted across reload (`SETUP · SEALED · 05/05 LOGGED`, button inert `[ SEALED ]`); 0 console errors.

**Deviations from PLAN.md / mockup:** none material. The mockup's `[ DEV: EMPTY STATE ]` toggle was a mockup-only device — in the real app the empty state is simply what 0/5-logged renders (per the task brief). `SetupState.tasks` shape changed from PLAN.md's `{complete, evidence?, completedAt?}` to `{status, evidence?, completedAt}` to carry the DEFERRED state (Round 0.4 needs a third state PLAN.md's boolean cannot express); schema still version 1 (no migration needed — empty `tasks` on existing stores).

### Phase B — HUD shell & design-system primitives ✓ (2026-05-20)

Persistent 4-panel HUD shell built (`AppShell` CSS-grid frame + `TopBar`/`LeftRail`/`RightRail`/`BottomStatusBar`/`ScanLineOverlay`) — verified non-remounting across routes (stable DOM node identity; only `<Outlet/>` swaps). Design-system primitives shipped in `components/{hud,glyphs,primitives,math}/`: `Panel`, `CornerBrackets`, `GlowButton`, `GlitchText`, `HudHeader`, `SegmentedProgress`, `TerminalInput`, `StatusPill`, `Kbd`; the three triple-coded status glyphs (`CleanGlyph`/`HoldGlyph`/`FailGlyph` + `StatusGlyph` switcher with glitch-in); `Modal` holo-panel; `InlineMath`/`BlockMath` KaTeX wrappers (base `katex.min.css` bundled, no CDN). `useReducedMotion` + `useHydrated` implemented; hydration boot-splash gate. Store actions added to `settingsSlice` (FX/reduced-motion toggles) + `intentionSlice` (`setIntention` with supersede history). `IntentionEditorModal` functional (saves to store). `deriveStage`/`stageLabel` helpers in `lib/derive.ts`. `tsconfig.app.json` gained `strict: true`.

**Verified:** `npm run build` ~7s · `tsc -b` clean (strict) · `biome check` 0 errors / 123 files · `vite preview` + Playwright: shell renders matching mockups, 0 console errors, routes navigate inside persistent frame, shell DOM stable across nav, intention modal saves + persists to `qmp:v1`, FX scanline toggle persists, `prefers-reduced-motion` CSS block present.

**Deviations from PLAN.md:** added `components/hud/{StatusPill,Kbd}.tsx` (required by components-spec, absent from PLAN's file tree — additive, not a restructure); added `stages/dashboard/IntentionEditorModal.tsx` (PLAN lists the editor as `[MODAL]` with no dedicated file — placed in `stages/dashboard/` per the tree); KaTeX base CSS imported in `globals.css` so the math primitive ships now (Phase B scope explicitly includes it).

### Phase A — Bootstrap & scaffold ✓ (2026-05-20)

Vite + React 18 + TS project initialized at project root (around existing `docs/`, `mockups/`). Full locked tech stack installed (641 packages). CP2077 design tokens ported to `tailwind.config.ts` + `src/styles/{globals,hud,fonts,katex-overrides}.css` (dual-sourced: Tailwind utilities + CSS vars for viz consumers). HashRouter + `base: './'` for `file://` compat. ~90-file scaffold tree per PLAN.md. Real foundations written: `types/state.ts` (`RootState`), Zustand store + 7 slices + `migrations.ts` (SCHEMA_VERSION 1), `lib/` utils. Fonts self-hosted via `@fontsource` (Orbitron 700/900, JetBrains Mono 400/500). `CLADUE.md` → `CLAUDE.md` (project root, project-specific content). `git init` done, not committed.

**Verified:** `npm install` clean · `npm run build` ~7s, `file://`-safe relative paths · `npm run dev`/`preview` serve, hash routes navigate, 0 console errors · `biome check` 0 errors / 120 files.

**Deviations from PLAN.md:** `@types/node` added (Vite scaffold requires it); fonts via `@fontsource` npm packages (PLAN.md-specified, genuinely offline/self-hosted); ambient type shims for `react-katex`/`react-plotly.js`; `EigenvalueDemoRoute` + `NotFoundRoute` added per IA.

---

## What's been completed

### Step 0.0 — Persist the plan ✓

- `docs/PLAN.md` written (58 KB, full implementation plan).
- `docs/STATUS.md` (this file) tracks execution.

### Phase 0 — Mockup approval gate ✓ (pending sign-off)

**Round 0.1 — Lead Designer:** foundation files written to `mockups/`.
- `shared.css` (22 KB, 805 lines) — full design token system + components + keyframes + `prefers-reduced-motion` override + 1024px responsive.
- `design-system.html` (35 KB, 709 lines) — kitchen-sink reference page.
- `components-spec.md` (18 KB, 339 lines) — class inventory + glyph SVG markup + microcopy rules + composition rules.
- `README.md` (5 KB) — how to view + iteration loop.

**Round 0.2 — Screen Designers (parallel):** 4 mockup HTML files written.
- `dashboard.html` (40 KB, 994 lines) — persistent 4-panel HUD shell, ActiveStageHero, IF/THEN card, Ship Queue, Status Log preview, Phase Roadmap.
- `calibration-session.html` (43 KB, 1066 lines) — active study screen, KaTeX-rendered Axler exercise, hex-bracketed status glyphs at large size, session timer, notes overlay with `▴ THIS CLICKED` toggle, dev-toggleable exit modal.
- `setup-and-report.html` (60 KB, 1404 lines) — Setup checklist (5 tasks across LOGGED/OPEN/DEFERRED states) + Calibration Report (treatment table, verdict panel, heatmap mock, SEAL panel) + dev-toggleable SEAL modal and Ship Composer.
- `eigenvalue-demo.html` (38 KB, 1048 lines) — interactive Three.js 3D rotation viz with live analytic eigenvalue readout, slider chrome themed, scene lighting in CP2077 palette.

### Round 0.3 — Revisions ✓

User feedback received on mockup review:

1. **hud-frame alignment bug** (`design-system.html` and any wrapping demo with shorter inner panels) — corner brackets floated detached from the inner panel because flex/grid stretched the frame past the panel's natural height.
   - **Fix:** `.hud-frame` in `shared.css` is now `display: flex; flex-direction: column;` with non-bracket children stretching (`flex: 1 1 auto; width: 100%`). Brackets excluded via `:not()` selectors so they keep absolute positioning. Affects all 5 mockup files; no per-screen adjustments needed.

2. **FX scanlines toggle button on `calibration-session.html`** — the floating top-right button looked bad on the dense session screen.
   - **Fix:** Moved into the keyboard cheatsheet footer as a `[F] FX // SCANLINES [ON]` chip. Hidden a11y button preserves the JS hook. Honors the session's keyboard-first ethos.

### Round 0.4 — UX QA punch-list ✓

Senior UX QA auditor dispatched against all 5 mockups + shared.css + components-spec.md. Returned 3 P0 / 5 P1 / 3 P2 findings against the project's anti-click-and-leave goals. Three Fix Agents dispatched in parallel (file-scoped to avoid merge conflicts).

**Calibration Session fixes** (`calibration-session.html`, 1095 → 1249 lines):
- **P0** Tag undo + current-tag readout: `▸ TAGGED · ⬢ <STATE> [U] UNDO` strip under exercise; `U` reverts. Closes the silent-mis-press trap door.
- **P1** Bound `S` to `THIS CLICKED` toggle; stubbed `N` (notes), `P` (pause), `?` (help) handlers so the documented keyboard surface matches reality.
- **P1** Exit modal: removed veil-click dismissal; `Esc` → STAY (safe default); `STAY` and `EXIT` now distinct handlers (`EXIT` logs + `TODO(router):` marker).
- **P1** IF/THEN line rewritten to canonical template.
- **P2** Right-rail `:focus-within { opacity: 0.95 }` — eliminates invisible-focus trap.

**Setup + Report fixes** (`setup-and-report.html`, ~1404 → 1809 lines):
- **P0** SEAL button now hard-disabled until paragraph ≥40 chars AND commit/URL non-empty. `EVIDENCE REQUIRED · PARAGRAPH ≥ 40 CHARS (X/40)` magenta validation line above button shows specific reason. Wired on `input`. `[ DEV: FILL ]` dev toggle populates sample valid content for reviewers.
- **P0** Empty-state pass: `[ DEV: EMPTY STATE ]` toggle flips Setup section between populated and first-run views. Empty header reads `SETUP · 00/05 LOGGED · NO EVIDENCE`; Task 01 elevated with `.is-start-here` outline + `STATUS · 01 → START HERE` strip + `neon-pulse` on its LOG CTA; SEAL panel locked with `SEAL LOCKED · 00/05 LOGGED`.
- **P2** Task 05 (QOSF) `[ SKIP FOR NOW ]` button — flips status to `▽ DEFERRED`, counts toward 05/05 SEAL gate. `DONE WHEN` line extended to `APPLICATION NOTED · OR DEFERRED`.

**Dashboard + components-spec fixes** (`dashboard.html` → 1164 lines; `components-spec.md` → 365 lines):
- **P0** Empty-state pass: `[ DEV: EMPTY STATE ]` topbar toggle. `data-empty` attribute on shell drives `.when-empty` / `.when-populated` swap. Empty IF/THEN card shows `NO INTENTION SET` + `[ SET IF/THEN ]` pulsing CTA (sole pulse in empty mode). Active Stage Hero → SETUP / PHASE 00 / 0-of-5 / RUN disabled. Ship Queue → `QUEUE EMPTY · STAND BY`. Status Log → `LOG EMPTY · NO SEAL YET`. Phase Roadmap active state moves to PHASE 00 / SETUP.
- **P1** Center `contract-strip` deleted (lines ~607-627); right rail keeps the canonical THE CONTRACT. ActiveStageHero now sits in freed vertical space.
- **P1** Dashboard `.ii-body` + statusbar `.ifthen` rewritten to canonical template `WHEN ALARM RINGS @ 06:30 → OPEN AXLER · BOOKMARK · 90 MIN · NO SIDEQUESTS`.
- **P1** `.nav-item--active` pulse animation locally overridden to `none`. Yellow inset + glow retained. Only RUN button pulses on populated dashboard.
- **P2** `tabindex="0"` removed from all 5 phase-roadmap cards; cursor → `default`.

**`components-spec.md` new section:** `### Canonical templates` added under § 3, documenting the IF/THEN template (`WHEN <TRIGGER> → <ACTION>`), rendering rules (ALL CAPS, `→` glyph, ` · ` clause separator, no first-person, no motivational copy), canonical mocked value, and empty-state copy. Specifies that Dashboard `.ii-body` and Calibration Session `.impl` block must match character-for-character.

---

## What's pending

### Phase 0 sign-off

User to spot-check the Round 0.4 fixes across 3 mockup files (`calibration-session.html`, `setup-and-report.html`, `dashboard.html`) and approve the full mockup set. Recommended walkthrough:
1. Open `dashboard.html`, toggle `[ DEV: EMPTY STATE ]` — verify single-pulse empty CTA, no contract-strip duplicate, canonical IF/THEN string.
2. Open `calibration-session.html` — press `1`, `U`, `S`; trigger exit modal via dev checkbox and confirm veil-click no longer dismisses.
3. Open `setup-and-report.html`, toggle `[ DEV: EMPTY STATE ]` (Setup section variant) and `[ DEV: FILL ]` (Report SEAL validation flip).

If approved → Phase A begins. If more issues → another revision round.

### Phases A–E (gated by Phase 0 approval)

| Phase | Goal | Status |
|---|---|---|
| A | Bootstrap Vite + Tailwind + Biome + replace CLADUE.md → CLAUDE.md + scaffold file tree + skeleton routes | Not started |
| B | Persistent HUD shell + design-system React primitives | Not started |
| C | Setup MVP (5 tasks + SEAL gate + Status Log auto-write) | ✓ Complete |
| D | Calibration MVP w/o visualizations (overview + session + report + Ship Queue + interleaved-review counter) | ✓ Complete |
| E | Visualizations + plots (R3F EigenvalueDemo + 5 other concept viz + dashboard plots) | Not started |

### Open items (decisions made, user may override)

Documented in `PLAN.md` § "Open items the user may want to override":
1. Long-paused session resume → defaults to "reset with banner".
2. Setup Task 04 evidence → text/URL only (no image upload).
3. Interleaved-review selection → auto-only, no curation.
4. Phase 1 unlock policy → still locked-pending-approval after Calibration SEAL.
5. Ship Composer templates → one per stage in MVP.
6. Math input → deferred to Phase 1.

---

## File inventory

```
/home/onadjar/projects/quatumlearning/quantum-math-prep/
├── docs/
│   ├── PLAN.md          ← canonical plan (saved 2026-05-18)
│   └── STATUS.md        ← this file
└── mockups/
    ├── shared.css                  ← design system stylesheet
    ├── design-system.html          ← kitchen sink reference
    ├── components-spec.md          ← class inventory + glyph SVG
    ├── README.md                   ← how to view
    ├── dashboard.html              ← Dashboard mockup
    ├── calibration-session.html    ← Calibration Session mockup
    ├── setup-and-report.html       ← Setup + Report mockup
    └── eigenvalue-demo.html        ← 3D math viz mockup
```

No `src/`, `package.json`, `node_modules/` — none of those exist yet. They land in Phase A.

---

## Agent dispatch log (audit trail)

| Date | Agent role | Output |
|---|---|---|
| 2026-05-18 | Explore — ui-ux-pro-max inventory | Structured asset report (styles, colors, typography, charts, UX) |
| 2026-05-18 | Explore — feature spec extraction | Full Setup + Calibration spec from plan doc |
| 2026-05-18 | Plan — Design System | Token system, glyphs, HUD primitives, CP2077 research |
| 2026-05-18 | Plan — Architecture | Tech stack, file tree, data model, state, routing, perf |
| 2026-05-18 | Plan — UX/Flows | 8 screen specs with ASCII wireframes, anti-click-and-leave patterns, microcopy library |
| 2026-05-18 | Lead Designer (foundation) | shared.css + design-system.html + components-spec.md + README |
| 2026-05-18 | Dashboard Screen Designer | dashboard.html |
| 2026-05-18 | Calibration Session Designer | calibration-session.html |
| 2026-05-18 | Setup + Report Designer | setup-and-report.html |
| 2026-05-18 | 3D Visualization Designer | eigenvalue-demo.html |
| 2026-05-19 | Fix Agent — hud-frame alignment | shared.css patched (+ components-spec.md note) |
| 2026-05-19 | Fix Agent — calibration FX toggle | calibration-session.html patched |
| 2026-05-19 | UX QA Auditor | Round 0.4 punch list: 3 P0 / 5 P1 / 3 P2 findings |
| 2026-05-19 | Fix Agent — calibration-session UX | Tag undo, S keybind, exit modal, IF/THEN voice, focus-within |
| 2026-05-19 | Fix Agent — setup-and-report UX | SEAL validation, Setup empty state, QOSF deferred path |
| 2026-05-19 | Fix Agent — dashboard + components-spec | Dashboard empty state, contract dedupe, IF/THEN canonical template, pulse rule, roadmap inert |

---

## How to update this file

After each phase boundary (or significant milestone), append to the relevant section above. Keep entries terse — this is a status snapshot, not a changelog.
