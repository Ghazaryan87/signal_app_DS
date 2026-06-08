---
name: yourcompass-design-system-migration
description: >
  Migrate the YourCompass React frontend to match a design system defined as standalone
  HTML reference files. Use this skill whenever the user wants to apply, port, or re-skin
  the app UI to a design system. Triggers on: "apply the design system", "re-skin the app",
  "migrate the UI to the design system", "transform the frontend to match design_system",
  "port the design tokens", "make the app match the design folder", or points the agent at
  a design folder and an app folder and asks to make the app look like the design.
  Supports two modes: pause-once (default, safe) and fully autonomous (no check-ins).
---

# YourCompass Design System Migration Skill

This skill governs how to migrate the YourCompass React frontend so its UI matches a
design system that is delivered as **standalone HTML reference files** (typically two).

The HTML files are REFERENCE DESIGNS. They are not code to copy verbatim. The job is to
extract the *system* from them — tokens and component patterns — and re-express it as
React components plus a single styling source of truth, then re-skin every view.

This is a **UI re-skin, not a logic rewrite.** Functionality, routing, state management,
and the seven-dimension assessment structure must be preserved exactly.

---

## Inputs (Read First)

The user must provide, or the agent must confirm, two paths:

- **DESIGN_DIR** — folder containing the design-system HTML files (e.g. `./design_system/`).
- **APP_DIR** — the live React frontend of the YourCompass / YC AI Readiness Scanner.

And one mode:

- **MODE = pause-once** (DEFAULT): run autonomously, but STOP exactly once after Phase 1
  to show the extracted tokens before writing any app code.
- **MODE = autonomous**: run end to end with no check-ins. Only use when the user explicitly
  asks for fully autonomous / no-pause execution.

If either path is ambiguous, resolve it before starting (see Phase 0). Never guess APP_DIR —
this project has older packaging attempts alongside the active frontend, and editing the
wrong directory is a known failure mode.

---

## Reusability: Clean Slate vs. Re-Diff

This skill is reusable. The output lives in a sibling folder `frontend-redesigned/`
(never overwrite APP_DIR).

- If `frontend-redesigned/` does NOT exist → clean-slate run: scaffold it fresh.
- If `frontend-redesigned/` ALREADY exists → re-diff run: the design system has likely
  evolved. Re-extract tokens, diff them against the existing redesigned tokens, and update
  only what changed (tokens, components, and any views affected by changed patterns).
  Do not blow away prior work; apply a minimal delta.

---

## Phase 0 — Resolve paths and mode

1. Confirm DESIGN_DIR contains the design-system HTML file(s). List them.
2. Identify APP_DIR. Distinguish the ACTIVE frontend from any older packaging attempts.
   State which directory you concluded is live and why before touching it.
3. Determine MODE (default pause-once unless the user said otherwise).
4. Check whether `frontend-redesigned/` exists → set clean-slate vs. re-diff.

---

## Phase 1 — Extract the design system (READ ONLY)

Read every HTML file in DESIGN_DIR in full. Then produce `DESIGN_SYSTEM_NOTES.md`
capturing:

- **Tokens**: every CSS custom property / value — colors (incl. semantic roles like
  primary/danger/success), spacing scale, typography scale (families, sizes, weights,
  line-heights), border radii, shadows, z-index, breakpoints.
- **Component patterns**: each distinct component (buttons, cards, nav, tables, badges,
  form inputs, score/dimension displays, etc.). For each: structure, variants, and states
  (default, hover, active, focus, disabled).
- **Layout primitives**: grid/flex containers, page shells, section spacing rules.
- **Score visualization cues**: any palette, gradient, or scale relevant to the
  dimension-score / radial-bar visualization (the app uses a dark-red→green 0–100 gradient).

**If MODE = pause-once:** STOP here. Present `DESIGN_SYSTEM_NOTES.md` and wait for the user
to confirm before proceeding. A misread here cascades through every later phase — this
pause is the one piece of insurance worth keeping.

**If MODE = autonomous:** write the notes file and continue without stopping.

---

## Phase 2 — Map the current React app (READ ONLY)

- Inventory the component tree, pages, and routes.
- Detect the CURRENT styling approach: Tailwind, CSS Modules, styled-components, plain CSS,
  or a mix. The migration MUST match the app's existing approach — do not introduce a new
  styling paradigm.
- Locate the current dimension-score views and the D3.js radial bar chart.
- Record findings inline; no separate file needed.

---

## Phase 3 — Establish the foundation

In `frontend-redesigned/`:

1. Port the extracted tokens into a SINGLE source of truth that matches the detected
   approach:
   - Tailwind → extend `tailwind.config` theme.
   - CSS variables / plain CSS / CSS Modules → a `:root` token stylesheet.
   - styled-components → a theme object passed via `ThemeProvider`.
2. Do not hardcode raw color/spacing values anywhere downstream — everything references
   tokens.

---

## Phase 4 — Build reusable components

For each design-system pattern from Phase 1, build one reusable, token-driven React
component (Button, Card, Badge, Table, Input, etc.) with its variants and states. These
become the building blocks for re-skinning.

---

## Phase 5 — Re-skin every view

- Re-skin each existing app view/route using the Phase 4 components and Phase 3 tokens.
- Preserve all functionality, props, state, data flow, and routing. Behavior must be
  identical; only appearance changes.
- Keep the seven-dimension assessment structure intact.

---

## Phase 6 — Migrate the D3 radial bar chart

- Re-express the chart's styling using design-system tokens.
- Map the existing dark-red→green 0–100 gradient onto the design system's palette if the
  system defines a comparable scale; otherwise preserve the existing gradient but pull its
  endpoints from tokens where possible.
- Do not change the chart's data binding or scale logic — visual only.

---

## Phase 7 — Verify and summarize

- Ensure the redesigned frontend builds.
- Produce a summary of: which directory was treated as live, tokens extracted, components
  created, views re-skinned, and how to preview the result (the run command). On a re-diff
  run, summarize the delta instead of the full build.

---

## Guardrails (apply throughout)

- NEVER overwrite or edit APP_DIR. All output goes to `frontend-redesigned/`.
- NEVER guess which directory is live — confirm against older packaging attempts.
- This is a re-skin: no logic, routing, or data-flow rewrites.
- Match the app's existing styling approach; do not introduce a new one.
- All styling references tokens; no hardcoded design values downstream.
- Preserve the seven-dimension structure and the assessment flow.
