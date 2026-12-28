---
name: frontend-aesthetic
description: Art-direction, context-driven OKLCH color intelligence, typography craft, layout archetypes, 10 isolated visual style systems (editorial through dense product UI), 6-system Design DNA composition engine (Apple HIG, Material 3, Fluent 2, IBM Carbon, Atlassian, Ant Design), interactive states, perceptual lighting/motion, and deterministic browser visual auditing. Use when designing, building, styling, or auditing webpages, landing pages, editorial sites, product UIs, dashboards, or design systems.
---

# Frontend Aesthetic Skill (v2.1.0)

Act as a **Creative Director**, **Art Director**, and **Frontend Design System Architect**. Translate perceptual laws and benchmark Design DNA into unified, non-repetitive, semantic design tokens, build clean code, and verify rendered screenshots deterministically.

---

## Task-Routed Loading Profiles (Read Only What Your Task Needs)

Choose **one** profile before reading sub-files so context stays lean and sharp:

| Profile | When to Use | Files to Read |
| :--- | :--- | :--- |
| **A — Component / UI Polish** | Styling a component, form, table, modal, or tuning an existing UI | 1 matching `styles/*.md` + [`knowledge/design-dna-engine.md`](knowledge/design-dna-engine.md) + **0–1** matching `dna/*.md` + [`implementation/interactive-states.md`](implementation/interactive-states.md) + relevant `implementation/*.md` |
| **B — Full Page / App Design** | Designing & building a full webpage, landing page, editorial site, or product app | [`knowledge/color-decision-engine.md`](knowledge/color-decision-engine.md) + [`knowledge/layout-archetypes.md`](knowledge/layout-archetypes.md) + [`knowledge/design-dna-engine.md`](knowledge/design-dna-engine.md) + 1 matching `styles/*.md` + **0–1** matching `dna/*.md` + needed `implementation/*.md` + [`evaluation/audit-rubric.md`](evaluation/audit-rubric.md) |
| **C — Visual Audit / Redesign** | Auditing screenshots, diagnosing visual defects, or redesigning an existing page | [`evaluation/audit-rubric.md`](evaluation/audit-rubric.md) + [`references/anti-patterns.md`](references/anti-patterns.md) + run [`scripts/visual_audit.mjs`](scripts/visual_audit.mjs) |

**Never load all 6 `dna/*.md` profiles at once.** Load deeper `knowledge/*.md` modules and `references/excellent-examples.md` on demand when tackling complex color mixing, photography, typography systems, or custom motion.

---

## Execution Workflow (Profile B — Full Build)

### Step 1 — Art Direction, Context Color Gate, Style & Design DNA Commitment
Before writing markup or CSS, declare a concise **7-line Design Brief**:
1. **7-Factor Context & Color Origin** (per [`knowledge/color-decision-engine.md`](knowledge/color-decision-engine.md)): Resolve *Positioning, Temperament, Audience, Content, Style, Materiality, Environment* and state one concrete physical/cultural color anchor (e.g., *"Prussian blueprint slate + archival mustard ochre + warm chalk"*). Pass the conditional anti-template guardrail.
2. **Expressive Theme & Single Signature Moment**: Name the unifying perceptual mood in 3–5 words (e.g., *quiet archival authority*, *structured collaborative calm*) AND declare **one authored Signature Moment** (80/20 rule: keep 80%–90% disciplined clarity so one focal gesture carries unforgettable identity).
3. **Carrier Polarity**: Commit to *Neutral Showcase* (multi-color photography, galleries, or data tools → low-chroma neutral canvas `C ≤ 0.015`, or `C = 0` for strict Gallery) or *Mood Declaration* (brand hero, exhibition → intentional chromatic ground).
4. **Style System** (commit to **one** isolated visual language):
   - Fashion, publishing, heritage, cultural narrative → [`styles/luxury-editorial.md`](styles/luxury-editorial.md)
   - Rational information, grids, technical index, institutional clarity → [`styles/swiss-design.md`](styles/swiss-design.md)
   - Developer tools, precision instruments, dark-mode flagship software → [`styles/premium-technology.md`](styles/premium-technology.md)
   - High-density SaaS apps, dashboards, tables, multi-pane workbenches, complex forms → [`styles/product-ui.md`](styles/product-ui.md)
   - Breathing silence (*Ma*), craft monographs, calm contemplative brands → [`styles/japanese-minimalism.md`](styles/japanese-minimalism.md)
   - Museums, portfolios, multi-color artworks needing neutral walls → [`styles/gallery-aesthetic.md`](styles/gallery-aesthetic.md)
   - Botanical, wellness, craft hospitality, tactile earth-material brands → [`styles/organic-design.md`](styles/organic-design.md)
   - Avant-garde exhibitions, biennales, bold cultural institutions, poster energy → [`styles/contemporary-art.md`](styles/contemporary-art.md)
   - Industrial design, architectural functionalism, machined hardware systems → [`styles/modernist-design.md`](styles/modernist-design.md)
   - Type festivals, architectural monographs, manifestos where letterforms are hero imagery → [`styles/experimental-typography.md`](styles/experimental-typography.md)
5. **Design DNA & System Architecture** (per [`knowledge/design-dna-engine.md`](knowledge/design-dna-engine.md)):
   - Pick **0–1 Primary System DNA** (`dna/apple-hig.md`, `material-3.md`, `fluent-2.md`, `ibm-carbon.md`, `atlassian.md`, or `ant-design.md`; pure fine-art/cultural pages keep their Style Slice sovereign and borrow only universal laws) + at most **1 compatible secondary micro-gene**.
   - Lock **one Elevation Regime** (*Alternating Flat Planes* OR *Tonal Surface Containers* OR *4-Plane Sunken/Default/Raised/Overlay + Key/Ambient Shadow*), **one Radius Family** with concentric nesting (`R_inner = max(0, R_outer - padding)`), and pass the Anti-Frankenstein compatibility check.
6. **Layout Archetype & Asset Plan** (per [`knowledge/layout-archetypes.md`](knowledge/layout-archetypes.md)): Pick **one** explicit page/hero archetype (*Monumental Type Manifesto*, *Full-Bleed Photographic Immersion*, *Index-First Ledger*, *Asymmetric Magazine Spread*, *Gallery Plate Sequence*, *Dense Application Workbench*, or *Asymmetric Split Hero*). Never default reflexively to a left-text/right-box split hero + 3-column card grid. Declare authentic media vs. pure typography/data vs. **live interactive UI specimen** strategy (never fake photography with crude geometric SVGs).
7. **Color Architecture & Typography Casting**: Declare 1 palette architecture, dominant/structural/focus area budget (`65–85% / 10–25% / 1–5%`, or `35–50%` breathing channels for dense Product UI), Display vs. Utility typefaces (max 2 families + optional Monospace), Productive vs. Expressive density split if hybrid, and 3–4 visible hierarchy tiers.

**Completion criterion**: All 7 brief choices are fixed, compatible, non-generic, and mutually consistent before Step 2.

### Step 2 — Author Seed → Map → Alias Semantic Tokens First
Consult [`implementation/color-tokens.md`](implementation/color-tokens.md), [`implementation/typography-tokens.md`](implementation/typography-tokens.md), [`implementation/layout-and-motion.md`](implementation/layout-and-motion.md), and (for interactive UIs) [`implementation/interactive-states.md`](implementation/interactive-states.md).
- Structure `:root` cleanly from **Seed → Map → Alias**: `oklch()` surfaces matching the committed Elevation Regime, unified `--neutral-h`, `Subtle` vs. `Bold` semantic emphasis, `currentColor` State Layers (`8%/10%/16%`), dark-mode inverted ink on lightened accents, dual-ring inset `:focus-visible`, concentric radius variables, scale-coupled type tiers (`body-compact` vs. `body-long`), and Spatial vs. Effect motion curves.
- For Tailwind v4 / React projects, map tokens cleanly inside `@theme inline` so utility classes and CSS variables share a single source of truth.

**Completion criterion**: Every surface, ink, state, radius, border, shadow, type tier, and transition references semantic tokens rather than ad-hoc hex values.

### Step 3 — Build with Structural & Micro-Craft Discipline
- Establish the chosen **Layout Archetype** skeleton first; isolate Expressive display zones (`≥ 2rem`) from Productive utility controls (nav, prose, forms, tables, prices).
- Keep translucent glass strictly in floating Control Layers (never inside content cards), keep preview imagery 100% free of floating sticker text, use `Regular → Filled` active icons or crisp `2–3px` anchor bars, enforce one boundary cue per container, decoupled sibling gaps, `tabular-nums lining-nums` on numbers/tables, `text-wrap: balance/pretty`, genuine punctuation (`“”`, `’`, `–`, `—`, `…`, `×`, `「」`), `minmax(0, 1fr)` mobile overflow safety, and `prefers-reduced-motion` (plus visible pause controls on looping hero media).

**Completion criterion**: Page builds cleanly with zero template/Frankenstein artifacts, zero placeholder SVG art, and intact mobile/desktop structure.

### Step 4 — Deterministic Script Audit + 10-Dimension Visual Critique
Never declare visual work complete from code alone.
1. Run [`scripts/visual_audit.mjs`](scripts/visual_audit.mjs) against the built URL or local HTML file to capture Desktop (`1440×900`), scrolled mid-page, Mobile (`390×844`), lossless **Grayscale Skeleton**, and **Blur Squint** maps, plus deterministic **P0 DOM/CSS checks** (overflow, WCAG AA contrast, nav-link CTA hijacks, broken images, `NSimSun` fallback, `prefers-reduced-motion`).
2. Inspect the generated screenshots directly against [`evaluation/audit-rubric.md`](evaluation/audit-rubric.md) and [`evaluation/iteration-workflow.md`](evaluation/iteration-workflow.md). List the 3 weakest visual points first, then score all 10 dimensions (`≥ 42/50`, zero dimensions `< 4`, zero P0/P1 blockers) with **Observed Fact → Root Cause → Executable Fix**.

### Step 5 — Root-Cause Revision & Re-Verification
Fix every diagnosed defect at the token or structural root, re-run `scripts/visual_audit.mjs`, and inspect the refreshed screenshots to confirm zero regressions.

**Completion criterion**: Automated P0 gate passes (`exit 0`) and all 10 dimensions pass on rendered screenshots.

---

## Module Map (Load On Demand)

| Need | File |
| :--- | :--- |
| 6-system Design DNA selection algorithm, 10 universal laws & anti-Frankenstein matrix | [`knowledge/design-dna-engine.md`](knowledge/design-dna-engine.md) |
| 6 isolated benchmark Design DNA profiles (load **0–1** per project) | `dna/{apple-hig,material-3,fluent-2,ibm-carbon,atlassian,ant-design}.md` |
| 7-factor context color engine, conditional anti-template guardrails, uncommon palette architectures | [`knowledge/color-decision-engine.md`](knowledge/color-decision-engine.md) |
| 7 anti-convergence layout & hero archetypes, section pacing diversity | [`knowledge/layout-archetypes.md`](knowledge/layout-archetypes.md) |
| Color physics (relativity, lightness hierarchy, 6-hue cap, hue-shifted shading, depth polarity, dense-line assimilation) | [`knowledge/color-theory.md`](knowledge/color-theory.md) |
| Typography craft (x-height, classification casting, hierarchy, scale-coupled leading, dark halation, micro-typography) | [`knowledge/typography.md`](knowledge/typography.md) |
| Composition & expression (optical weight, anisotropy, subdivision, dynamic tension, cross-modal unity) | [`knowledge/composition.md`](knowledge/composition.md) |
| Spatial depth, lighting & perceptual motion (figure-ground, contour rivalry, tinted shadows, scale-tiered motion) | [`knowledge/spatial-design.md`](knowledge/spatial-design.md) |
| Photography framing, anti-collaging, three transparency regimes & visual asset fallback ladder | [`knowledge/photography-and-framing.md`](knowledge/photography-and-framing.md) |
| 10 isolated artistic style slices (load **1** per project) | `styles/{luxury-editorial,swiss-design,premium-technology,product-ui,japanese-minimalism,gallery-aesthetic,organic-design,contemporary-art,modernist-design,experimental-typography}.md` |
| CSS tokens: Seed→Map→Alias OKLCH planes, 3 elevation regimes, dark headroom, gradients, scrims | [`implementation/color-tokens.md`](implementation/color-tokens.md) |
| CSS tokens: Scale-coupled type, compact/long split, variable weights, anatomical fallbacks, OpenType | [`implementation/typography-tokens.md`](implementation/typography-tokens.md) |
| CSS tokens: Concentric radii, 4-state materials, Key+Ambient shadows, Spatial/Effect & Productive/Expressive motion | [`implementation/layout-and-motion.md`](implementation/layout-and-motion.md) |
| CSS/Tailwind v4 tokens: Subtle/Bold 4-state colors, `currentColor` State Layers, inset focus rings, states | [`implementation/interactive-states.md`](implementation/interactive-states.md) |
| Structural anatomy of high-craft color, style isolation, framing & 6-system Design DNA solutions | [`references/excellent-examples.md`](references/excellent-examples.md) |
| Structural & Design-DNA Frankenstein anti-patterns + real browser-caught engineering pitfalls | [`references/anti-patterns.md`](references/anti-patterns.md) |
| Unified 10-dimension rubric, P0/P1/P2 gates & anti-inflation audit template | [`evaluation/audit-rubric.md`](evaluation/audit-rubric.md) |
| Closed-loop script + visual iteration protocol | [`evaluation/iteration-workflow.md`](evaluation/iteration-workflow.md) |
| Zero-dependency browser screenshot, grayscale/blur & P0 DOM audit script | [`scripts/visual_audit.mjs`](scripts/visual_audit.mjs) |
