# Components Spec — Screen Designer Reference

Read this before building any of the four Round 0.2 screen files. Every class lives in `shared.css`. Do not redefine tokens. Do not introduce new colors. Do not invent new component classes — compose existing ones.

---

## 1. Class inventory

### 1.1 Typography utilities

| Class       | Size / weight                 | Use                                         | Example                                                  |
|-------------|-------------------------------|---------------------------------------------|----------------------------------------------------------|
| `.t-hero`   | Orbitron 900 · 56/60 · +0.08em UPPER | Marquee — splash, root brand               | `<h1 class="t-hero">QUANTUM // PREP</h1>`                |
| `.t-h1`     | Orbitron 900 · 42/48 · +0.06em UPPER | Page title                                  | `<h1 class="t-h1">CALIBRATION PROTOCOL</h1>`             |
| `.t-h2`     | Orbitron 700 · 28/34 · +0.05em UPPER | Section heading                             | `<h2 class="t-h2">AXLER CH 5 — EIGENVALUES</h2>`         |
| `.t-h3`     | Orbitron 700 · 20/26 · +0.04em UPPER | Card heading                                | `<h3 class="t-h3">EXERCISE 5.B.3</h3>`                   |
| `.t-label`  | JBM 500 · 11/14 · +0.12em UPPER     | Section label, eyebrow                      | `<span class="t-label">DAILY WINDOW</span>`              |
| `.t-body`   | JBM 400 · 14/22 · +0.01em           | Body / prose                                | `<p class="t-body">Show that the operator is...</p>`     |
| `.t-data`   | JBM 500 · 16/20 · 0                 | Numeric data readouts                       | `<span class="t-data">47:12 / 90:00</span>`              |
| `.t-micro`  | JBM 500 · 10/12 · +0.08em UPPER     | Micro caption, register chrome              | `<span class="t-micro">LAST SEAL // 2026-05-17</span>`   |

Color modifiers: `.t-y` `.t-c` `.t-m` `.t-dim` `.t-mute` `.t-ink`.

### 1.2 Panels (chamfered cards)

| Class                      | Effect                                                                                     |
|----------------------------|--------------------------------------------------------------------------------------------|
| `.panel`                   | Base — `void-2` bg, inset 1px yellow @ 10%, hover strengthens + glow.                       |
| `.panel--chamfer-sm`       | 6px corner cut (top-left + bottom-right).                                                  |
| `.panel--chamfer-md`       | 12px corner cut (default; use this for most cards).                                        |
| `.panel--chamfer-lg`       | 20px corner cut (hero cards).                                                              |
| `.panel--cyan`             | Inset border switches to cyan @ 18%.                                                       |
| `.panel--magenta`          | Inset border switches to magenta @ 18%.                                                    |
| `.panel--inset`            | Background drops to `void-3` (use for nested panels inside `.panel`).                       |

Example:
```html
<div class="panel panel--chamfer-md">
  <p class="t-label">SETUP</p>
  <p class="t-h3">03/05 LOGGED</p>
</div>
```

### 1.3 HUD frame (corner brackets)

Wrap a `.panel` (or any container) in `.hud-frame` and add the four `<span>` corner elements. **No corner brackets without a parent container** — they position absolutely against the frame.

```html
<div class="hud-frame">
  <span class="br-tl"></span>
  <span class="br-tr"></span>
  <span class="br-bl"></span>
  <span class="br-br"></span>
  <div class="panel panel--chamfer-md">…</div>
</div>
```

Variants:
- `.hud-frame--cyan` — brackets render cyan with cyan glow.
- `.hud-frame--magenta` — brackets render magenta with magenta glow.

The frame is a column flex container: its direct child (the panel) stretches to fill the frame's full width and height. This keeps the corner brackets pinned to the visible card edge even when the frame is stretched vertically by a surrounding `grid` or `flex` parent (e.g. `align-items: stretch` rows). Always put exactly one content child inside `.hud-frame` (plus the four bracket spans).

### 1.4 Scan-line overlay

One per page. Place once at the top of `<body>`:

```html
<div class="scanlines" data-scanlines aria-hidden="true"></div>
```

Toggle by setting `display: none` or removing the element. The class is **forced off** by `prefers-reduced-motion`.

### 1.5 Buttons

| Class                          | Use                                            |
|--------------------------------|------------------------------------------------|
| `.glow-btn`                    | Primary action — yellow fill, neon halo.       |
| `.glow-btn--secondary`         | Cyan outline — secondary action.               |
| `.glow-btn--destructive`       | Red outline — destructive (abort, delete).     |
| `.glow-btn--ghost`             | Minimal — least visual weight.                 |
| `.glow-btn--sm` / `.glow-btn--lg` | Size modifiers.                              |

Rule: **one primary `.glow-btn` per screen** (per density region). Other actions use secondary / ghost.

### 1.6 Terminal input

```html
<label class="terminal-input">
  <input type="text" placeholder=" _AXLER_CH:5_EX:3" spellcheck="false" autocomplete="off" />
</label>
```

The cyan `>` prompt is pseudo-element; the `placeholder` should start with a leading space so the underscore caret sits where the user expects.

### 1.7 Segmented progress

Render N segments via JS (or paste static spans). Filled segments get `.is-filled`.

```html
<div class="segmented-bar">
  <span class="seg is-filled"></span>
  <span class="seg is-filled"></span>
  <span class="seg"></span>
  <!-- … -->
</div>
```

Variants: `.segmented-bar--cyan`, `.segmented-bar--magenta`.

### 1.8 Status glyphs

See § 2 below for **verbatim copy-paste SVG**.

### 1.9 Status pills

```html
<span class="status-pill status-pill--logged">LOGGED</span>
<span class="status-pill status-pill--open">OPEN</span>
<span class="status-pill status-pill--locked">LOCKED</span>
<span class="status-pill status-pill--active">ACTIVE</span>
```

- `--logged` magenta · `--open` cyan · `--locked` gray dim · `--active` yellow + neon-pulse animation.

### 1.10 KBD chips

```html
<span class="kbd">Enter</span>
<span class="kbd kbd--y">1</span>
<span class="kbd kbd--c">N</span>
<span class="kbd kbd--m">Esc</span>
```

### 1.11 Animation utilities

| Class           | Behavior                                                                            |
|-----------------|-------------------------------------------------------------------------------------|
| `.glitch-once`  | Plays the `glitch` keyframe once on add. Re-trigger by removing + re-adding via JS. |
| `.neon-pulse`   | Looping `pulse` keyframe. **One per screen max.**                                   |
| `.caret::after` | Append `_` with blinking cyan caret animation.                                      |

### 1.12 Layout helpers

| Class             | Use                                                          |
|-------------------|--------------------------------------------------------------|
| `.stack`          | `display: flex; flex-direction: column; gap: 16px;`          |
| `.row`            | `display: flex; align-items: center; gap: 16px;`             |
| `.row--between`   | Add `justify-content: space-between`.                        |
| `.row--wrap`      | Add `flex-wrap: wrap`.                                       |
| `.grid`           | `display: grid; gap: 16px;` (set columns inline).            |
| `.divider`        | Thin gradient divider.                                       |
| `.divider--neon`  | Yellow neon divider.                                         |
| `.sr-only`        | Screen-reader-only.                                          |

---

## 2. Status glyph SVG — verbatim copy-paste

All three are 24×24 viewBox. Hex vertices computed from radius 11 around center (12,12), vertex-up: `12,1 21.5,6.5 21.5,17.5 12,23 2.5,17.5 2.5,6.5`. Stroke uses `currentColor` so the variant class drives color + drop-shadow glow.

### CLEAN — chevron interior

```html
<span class="glyph glyph--clean" role="img" aria-label="Cleared">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <polygon points="12,1 21.5,6.5 21.5,17.5 12,23 2.5,17.5 2.5,6.5" stroke-width="2" />
    <path d="M9.5 7.5 L16 12 L9.5 16.5 Z" fill="currentColor" stroke="currentColor" stroke-width="1" />
  </svg>
</span>
```

### HOLD — three horizontal bars interior

```html
<span class="glyph glyph--hold" role="img" aria-label="Hold — needs review">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <polygon points="12,1 21.5,6.5 21.5,17.5 12,23 2.5,17.5 2.5,6.5" stroke-width="2" />
    <line x1="7" y1="9.5"  x2="17" y2="9.5"  stroke-width="2" />
    <line x1="7" y1="12"   x2="17" y2="12"   stroke-width="2" />
    <line x1="7" y1="14.5" x2="17" y2="14.5" stroke-width="2" />
  </svg>
</span>
```

### FAIL — X interior

```html
<span class="glyph glyph--fail" role="img" aria-label="Failed — needs work">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <polygon points="12,1 21.5,6.5 21.5,17.5 12,23 2.5,17.5 2.5,6.5" stroke-width="2" />
    <line x1="8.25"  y1="8.25"  x2="15.75" y2="15.75" stroke-width="2.25" />
    <line x1="15.75" y1="8.25"  x2="8.25"  y2="15.75" stroke-width="2.25" />
  </svg>
</span>
```

### Sizes

Add `.glyph--lg` (48×48) or `.glyph--xl` (96×96) on the outer `<span>`. The viewBox stays 24×24; CSS scales the wrapper. SVG strokes scale crisply because they're vector. Verify visual: chevron, three bars, and X must be unmistakably distinct in grayscale.

### When you need a generic SVG element (non-status)

Hand-author. No icon library, no Phosphor in mockups (Phosphor is for the React app). For mockup-stage icons, build from primitives (lines, polygons, paths). Stroke `currentColor`. 2px nominal stroke. No fills unless interior symbol. 24×24 viewBox.

---

## 3. Microcopy register

Terse. Instrumental. Hacker-OS register. Active voice. No exclamations. No greetings. No emoji. No "please." No "you" unless instructional. Numbers in mono with leading zeros (`03/05`, not `3 of 5`).

### Do this · not that

| Bad (do not write this)                  | Good (write this)                                  |
|------------------------------------------|----------------------------------------------------|
| "Welcome back, Oscar!"                   | `OPERATOR: O.N. // SYSTEM READY`                   |
| "You've completed 3 of 5 tasks"          | `SETUP 03/05 ▰▰▰░░`                                |
| "Loading exercises…"                     | `FETCHING AXLER.CH5.EX[*]`                          |
| "Great job!"                             | `CLEAN. NEXT.`                                     |
| "An error occurred"                      | `FAULT // RETRY?`                                  |
| "Are you sure?"                          | `CONFIRM ABORT?`                                   |
| "Start session"                          | `⏵ INITIATE` or `⏵ RESUME CH 6 — 47:12`            |
| "Save changes"                           | `COMMIT`                                           |
| "Cancel"                                 | `ABORT`                                            |
| "Edit"                                   | `EDIT` or `[EDIT]` (square brackets in chrome)     |
| "Open settings"                          | `CONFIG`                                           |
| "View all"                               | `INDEX // ALL`                                     |
| "No items yet"                           | `QUEUE EMPTY. STAND BY.`                           |
| "Tap to log evidence"                    | `EVIDENCE REQUIRED`                                |
| "5 minutes left"                         | `T-MINUS 05:00`                                    |

### Canonical labels

- Status: **CLEAN** / **HOLD** / **FAIL** (uppercase always).
- Stage: **SETUP** / **CALIBRATION** / **PHASE 1** / **PHASE 2** / **PHASE 3** / **PHASE 4** / **RAMP**.
- Phase plain names: **LA MASTERY** · **LA → QUANTUM** · **BRIDGE** · **DEPTH** · **RAMP**.
- Time-of-day chrome: `T 06:30` / `T-MINUS 47:12`.
- Identity chrome: `OPERATOR: O.N.`
- Logging verbs: **SEAL** (commits a stage), **LOG** (writes an entry), **SHIP** (publishes externally), **TAG** (assigns a status glyph).
- Negative states: `LOCKED` · `LOCKED PENDING APPROVAL` · `OWED` · `STALLED` · `FAULT`.
- Visual brackets / decoration:
  - `//` for separators (`SETUP // 03/05`).
  - `[…]` for chrome containers (`[FX: SCANLINES ON]`).
  - `▶ ⏵ ▴ ▰ ░ ▣` are allowed as low-level ASCII chrome (NOT emoji). Use sparingly.

### Canonical templates

#### IF/THEN (Implementation Intention)

The IF/THEN string is the operator's pre-committed first action. It is rendered identically on **Dashboard `.ii-body`** (Implementation Intention card) and **Calibration Session status bar** (`.impl` block). Renderings must match character-for-character.

- **Format**: `WHEN <TRIGGER> → <ACTION>`
- **Rendering rules**:
  - ALL CAPS — every word, every separator.
  - Arrow glyph is `→` (HTML `&rarr;`). Not `->`, not `>`, not `▶`.
  - Trigger and action segments separated by ` · ` (middle dot) when they contain multiple clauses.
  - **No first-person.** No "I", no "my". The trigger is environmental (alarm, time, location); the action is imperative (`OPEN`, `WORK`, `RUN`).
  - **No motivational copy.** No "before anything else feels good", no "to stay on track". The template is a contract, not a pep talk.
  - No punctuation beyond `·` and the arrow. No trailing period.
- **Canonical mocked value** (use verbatim wherever IF/THEN is rendered in mockups):

  ```
  WHEN ALARM RINGS @ 06:30 → OPEN AXLER · BOOKMARK · 90 MIN · NO SIDEQUESTS
  ```

- **Empty-state copy** (when no intention is set, e.g. first-run Dashboard):
  - IF/THEN card body: `NO INTENTION SET` followed by primary CTA `[ SET IF/THEN ]`.
  - Status bar fallback: `NO INTENTION SET · SET IF/THEN TO PROCEED`.

### Tone calibration

The user is half-awake at 06:30. Every line must:
1. Be readable at a glance — no decoding.
2. Tell them **what state the system is in** — not what to feel about it.
3. Tell them **what action is available** — not why they should care.

If a string feels conversational or motivational, delete it.

---

## 4. Composition rules

These rules are load-bearing — violations break the aesthetic.

### 4.1 Density & rhythm

- **One `.neon-pulse` element per screen, maximum.** It is the primary next-action CTA. Anything else pulsing is noise.
- **No `border-radius` anywhere.** Everything is square or chamfered via `clip-path`. If you need rounding, use a `.panel--chamfer-*` cut. Period.
- **No drop-shadow on text** except heading marquees and glyphs. Body text stays crisp.
- **No blur** except `backdrop-filter` on modal holo-panels (and even there, with solid-color fallback).

### 4.2 Color discipline

- Yellow `#FCEE0A` is the **signature**. Reserve it for: primary CTA, active-stage indicators, the current focused item, segmented-bar fills. **Do not use yellow for body text** (use ink-300).
- Cyan is for: info, focus rings, links, terminal prompts. Cyan is the only color that may color body text in informational micro-contexts.
- Magenta is for: secondary accents, ship-queue, "active highlight" emphasis (e.g. row being edited).
- Status colors (clean/hold/fail) are reserved for the three glyphs and their respective contexts. Do not use `#00FF88` decoratively.

### 4.3 Motion discipline

- `.glitch-once` fires **only on state change** — route transitions, status-glyph press, SEAL success. Never on hover (the design-system page hover demo is for show; production apps strip the hover trigger).
- **Scan-lines are page-level**, not per-component. Render once in `<body>`. Toggling is global state.
- Active-timer countdown is the only allowed looping animation besides scan-lines, terminal caret, and neon-pulse.
- All motion paths through `prefers-reduced-motion: reduce` are dead-ends. Confirm with DevTools emulator before declaring done.

### 4.4 KaTeX styling in screen files

For `calibration-session.html`, load KaTeX from CDN:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.0/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.0/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.0/dist/contrib/auto-render.min.js"
        onload="renderMathInElement(document.body, { delimiters: [{left:'$$', right:'$$', display:true}, {left:'$', right:'$', display:false}] });"></script>
```

Then override KaTeX colors inline in the screen file:

```html
<style>
  .katex { color: var(--ink-100); }
  .katex .mord, .katex .mop, .katex .mbin, .katex .mrel, .katex .mopen, .katex .mclose,
  .katex .mpunct, .katex .minner, .katex .mfrac, .katex .msupsub { color: inherit; }
  .katex .mathnormal { color: var(--neon-cyan-400); }    /* variables in cyan */
  .katex .mathit     { color: var(--neon-cyan-400); }
  .katex-display     { padding: 12px 16px; background: var(--void-3); box-shadow: inset 0 0 0 1px var(--void-5); }
</style>
```

Math typography keeps its serifs — do not theme glyph shapes to Orbitron.

### 4.5 Persistent shell (dashboard + session screens)

- **TopBar** spans full width, ~48px tall, displays `T 06:30 · OPERATOR: O.N. · STAGE chip · timer (if active)`.
- **LeftRail** ~220px wide, vertical nav list with active-state magenta highlight + corner bracket.
- **RightRail** ~280px wide, The Contract (4 bullets) + Two Engines reframe block.
- **BottomStatusBar** spans bottom, ~40px tall, shows current Implementation Intention with `[EDIT]` affordance.
- These four chrome surfaces **never re-render between routes** in the React app — in mockups, keep them visually identical across screens.

### 4.6 Accessibility checklist (per screen)

- All status glyphs carry `role="img"` + descriptive `aria-label` (never just the symbol name — say what it *means*).
- All interactive elements reachable via Tab in logical reading order.
- `:focus-visible` shows the cyan focus ring (`var(--focus-ring)`).
- Contrast: foreground text vs. nearest opaque background must be ≥4.5:1 (body) or ≥3:1 (large text). The design tokens are pre-vetted; mixing custom hex values risks failures.
- Test with the OS-level `prefers-reduced-motion: reduce` on. Nothing should move except the timer numbers.

### 4.7 File-level checklist for each screen mockup

- [ ] `<link rel="stylesheet" href="shared.css">` in `<head>`.
- [ ] `<div class="scanlines" data-scanlines aria-hidden="true"></div>` right inside `<body>`.
- [ ] `<div class="app"> … </div>` wrapper so content sits above the body ambient gradient.
- [ ] At most one `.neon-pulse` element.
- [ ] No emoji. No basic HTML icons. (Search: `grep -P '[\x{1F300}-\x{1FAFF}]' file.html` should find nothing.)
- [ ] All custom SVG glyphs are 24×24 viewBox with `currentColor` strokes.
- [ ] Microcopy register pass — re-read every visible string with this doc § 3 open.
- [ ] Open in browser. Squint test: does it read as one machine speaking? Or as a Bootstrap admin theme?

---

## 5. Reference

- `docs/PLAN.md` — full source of truth.
- `mockups/design-system.html` — visual reference; open it side-by-side while building.
- `mockups/shared.css` — every class is defined here.
