# QUANTUM // MATH-PREP — Mockups

Static HTML mockups for the **Cyberpunk 2077 HUD** design system that drives the React app. No build step, no node_modules — open the files directly in a browser.

These exist as a **hard approval gate** before any TypeScript / React code is written. The user must approve the aesthetic, layout, and microcopy here. Iteration loop: user reviews → requests changes → designer agents revise → repeat → approval.

---

## What each file is

### Foundation (Round 0.1 — this round)

| File                  | Purpose                                                                       |
|-----------------------|-------------------------------------------------------------------------------|
| `shared.css`          | The full reusable stylesheet — tokens, type, components, keyframes, motion safeguards. **Every screen file links this.** |
| `design-system.html`  | Kitchen-sink reference. Every color, type style, glyph at 24/48/96px, button variant, panel variant, progress state, terminal input, status pill, kbd chip, glitch demo, neon-pulse demo, scanline overlay with toggle. |
| `README.md`           | This file.                                                                    |
| `components-spec.md`  | Reference for the four Screen Designer agents — class inventory, copy-paste glyph SVG markup, microcopy register, composition rules. |

### Screens (Round 0.2 — next round, NOT in this delivery)

| File                       | Purpose                                                               |
|----------------------------|-----------------------------------------------------------------------|
| `dashboard.html`           | Persistent shell + ActiveStageHero + Intention + Ship Queue + Status Log + Phase Roadmap. |
| `calibration-session.html` | Active session: timer, KaTeX exercise, 3 status buttons, notes overlay, concept tab. |
| `setup-and-report.html`    | Setup checklist (top) + Calibration Report (bottom) + Ship Composer modal. |
| `eigenvalue-demo.html`     | 3D interactive viz via three.js CDN proving the viz framework carries the aesthetic. |

---

## How to view

```
# Linux
xdg-open /home/onadjar/projects/quatumlearning/quantum-math-prep/mockups/design-system.html

# WSL / Windows
explorer.exe design-system.html

# Any OS — paste path into browser URL bar
file:///home/onadjar/projects/quatumlearning/quantum-math-prep/mockups/design-system.html
```

Fonts load from Google Fonts CDN (one-time online cost). Once cached, they work offline. The actual app self-hosts via `@fontsource`.

---

## Aesthetic anchor

**Cyberpunk 2077 vibrant neon HUD.** Yellow `#FCEE0A` (signature) + magenta `#FF2A6D` + cyan `#05D9E8` on void `#0A0A0F`. Angular brutalist **chamfered** panels (never rounded). Glitch effects on state change. Toggleable scan-line overlay. Holographic atmosphere. Orbitron 700/900 uppercase headings; JetBrains Mono everywhere else.

---

## Three load-bearing rules (non-negotiable)

1. **No emoji. No basic HTML icons.** Custom SVG glyphs only. The three status glyphs (CLEAN / HOLD / FAIL) are hex frame + distinctive interior symbol — copy-paste markup is in `components-spec.md`.
2. **WCAG AA contrast minimum.** Background is `#0A0A0F` — never pure `#000` (fails with neon strokes). Body text uses `--ink-300` (16.8:1 against void.0). Status is triple-coded as **shape + color + label** so it survives colorblindness and grayscale.
3. **`prefers-reduced-motion` is respected for every animation.** Scanlines disable, glitch disables, pulse disables, transitions zero out. Already wired in `shared.css`.

---

## Iteration loop

```
user reviews mockups
   │
   ▼
requests changes (microcopy · layout · color · density · glyph adjustments)
   │
   ▼
designer agents revise relevant files
   │
   ▼
user re-reviews
   │
   ▼
APPROVED  →  Implementation Phases A–E begin (Vite + React + TypeScript).
```

No React code is written until the user explicitly says "approved." See `docs/PLAN.md § Implementation Phase 0` for the full gate spec.

---

## File inventory at end of Round 0.2

```
mockups/
├── shared.css                — foundation stylesheet
├── design-system.html        — kitchen-sink reference
├── README.md                 — this file
├── components-spec.md        — agent reference
├── dashboard.html            — Round 0.2
├── calibration-session.html  — Round 0.2
├── setup-and-report.html     — Round 0.2
└── eigenvalue-demo.html      — Round 0.2
```

Total expected size <500KB. Pure HTML + CSS + CDN JS. No build, no install.
