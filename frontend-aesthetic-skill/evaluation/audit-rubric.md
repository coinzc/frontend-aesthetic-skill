# Unified 10-Dimension Aesthetic Audit Rubric

Single source of truth for rendered visual evaluation. Pair this rubric with [`scripts/visual_audit.mjs`](../scripts/visual_audit.mjs) and [`iteration-workflow.md`](iteration-workflow.md).

> **Anti-Scorecard & Anti-Inflation Rule**: Never output bare scores. Before scoring, explicitly list the **3 weakest visual flaws** observed in the rendered screenshots. Every dimension score MUST cite an **Observed Fact** from the screenshots, a **Root Aesthetic Cause**, and—for any score `< 5`—an **Executable Fix** at the token or structural root.

---

## 1. Release Gates & Severity Tiers

| Gate | Requirement | Verification |
| :--- | :--- | :--- |
| **P0 Hard Blocker (Auto-Reject)** | Any WCAG AA text/CTA contrast failure (`< 4.5:1` normal / `< 3:1` large), horizontal overflow at `1440px` or `390px`, `<nav>` link selector hijacking CTA contrast, broken image (`naturalWidth === 0`), `NSimSun/SimSun` fallback pollution, missing `prefers-reduced-motion`, or unexempted AI-template cliché → **Fail regardless of total score.** | Deterministic check via `scripts/visual_audit.mjs` (`exit 0` required) + visual check |
| **P1 Major Defect (Must Fix)** | Grayscale figure-ground collapse (`ΔL < 0.18`), dark-mode black crush (`L < 0.13`), scroll-edge amputation, contour rivalry, missing `:focus-visible` on interactive controls, crude geometric SVG posing as photography/art, or cross-style contamination → **Iterate V1→V2 and re-capture.** | Grayscale/blur maps + script warnings + visual audit |
| **P2 Polish Refinement** | 2-char CJK/Latin orphan tails, uneven framing mounts across adjacent gallery cards, minor vertical rhythm imbalance, meta-copy leakage, or diluted accent dots → **Fix before ship.** | Visual inspection |
| **Ship Bar (`Pass`)** | **`visual_audit.mjs` P0 = 0**, **Total ≥ 42 / 50**, **zero dimensions < 4**, **zero P1 defects**. | Rendered screenshots + JSON report |

---

## 2. 10-Dimension Checklist & Behavioral Anchors (`1–5` Each, Max `50`)

| # | Dimension & Key Checks | `1–2` Reject / Template | `3` Passable / Generic | `4` High-Craft | `5` Art-Director Benchmark |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Visual Cohesion & Cross-Modal Unity** — One Expressive Theme across layout, radius, type, color, motion; unified `--neutral-h`; carrier polarity matches content. | Clashing moods or mixed neutral temperatures (cold slate on warm ivory). | Tidy, but one channel (pill buttons or bouncy motion) feels borrowed. | All 5 channels serve one explicit theme with consistent neutral hue. | Effortless unity; every plane, corner, typeface, and pause feels authored by one hand. |
| **2** | **Color Relationships, Ambient Light & Area Budget** — Dominant ground owns atmosphere; focus accent locked to semantic anchors; clean grayscale/blur separation; cone-calibrated light/dark accents; Logo-Off domain identity. | Rainbow clutter (`> 6` hues), vibrating equal-lightness borders, crushed `#000`, or grayscale merge. | Clean contrast, but predictable default palette or scattered accent usage. | Disciplined area budget, gravity-locked focus accent, clear grayscale/blur separation, synced ambient light. | Domain-true, memorable palette (unmistakable with logo hidden) honoring natural hue brightness peaks. |
| **3** | **Typography Taste & Micro-Craft** — Max 2 contrasting families (+ optional mono); tight display leading (`0.95–1.10`); flush-left `55–68ch` (`30–40em` CJK) body; `tabular-nums`; real curly quotes; Expressive/Utility isolation. | Near-twin sans mix, loose display leading, `NSimSun` fallback, straight quotes, or expressive font in body/forms. | Legible pairing, but lacks micro-craft (missing `tabular-nums`, orphan tails, flat hierarchy). | Crisp family contrast, sculptural display, balanced headings, clean CJK/Latin rhythm & punctuation. | Editorial/instrument-grade cadence; zero orphan tails, effortless non-size hierarchy. |
| **4** | **Layout Archetype, Optical Balance & Tension** — Committed non-repetitive archetype (not reflexive Split-Hero + 3 cards); 2–4 lightness planes; optical vertical lift & LTR counterweight; zero `48:52` wavering or uncountered skew; single glance readability. | Reflexive generic Split-Hero template, wavering ratios, unanchored dark holes, or crooked tilts. | Conventional stacked layout; stable but visually inert or slightly repetitive across bands. | Deliberate layout archetype, paced section rhythm, optical counterweight, single directional flow. | Magnetic simultaneous-glance skeleton with varied pacing and purposeful visual tension. |
| **5** | **Visual Hierarchy & Reading Flow** — Clear Tier 1→2→3→4 scan path verified in blur/squint map; decisive `≥ 200` weight steps without `900`-over-`100` crush. | Competing focal shouts; primary CTA indistinguishable from secondary chrome. | Readable top-to-bottom, but mid-page tier transitions feel flat. | Clear scan path confirmed in blur map; clean separation between primary, secondary, and metadata tiers. | Unmistakable 1-second visual gravity straight from focal anchor to primary action. |
| **6** | **Whitespace, Figure-Ground & Density** — Outer `padding >` inner `gap`; negative-space channels evenly paced; background texture `≤ 8%`; zero shared-border contour rivalry; density fits genre (`65–85%` editorial vs. `35–50%` dense Product UI). | Cramped cells, hollow texture inversion, darkened dense grids, or editorial bloat in a data tool. | Adequate spacing, but uniform card padding regardless of content density. | Even negative-space channels, decoupled sibling gaps, domain-calibrated density. | Negative space works as an active architectural partner tuned precisely to user workflow. |
| **7** | **Materiality, Elevation Regime & Asset Integrity** — Single committed elevation regime (Alternating / Tonal / 4-Plane+Shadow); concentric radii (`R_inner = R_outer - pad`); glass strictly in floating controls (never content cards); authentic imagery or live UI specimen (zero crude SVG stand-ins); zero sticker overlays on media. | Mixed elevation regimes, non-concentric corners, glass inside data cards, `#000` shadows, sticker badges over photos, or crude SVG placeholders. | Clean flat surfaces, but uncalibrated lighting, inconsistent corner nesting, or weak asset integration. | Committed elevation regime, concentric curvature, control-only glass, authentic media/live UI proof, zero collaging. | Physical honesty; effortless material clarity, unified lighting, and disciplined asset craft. |
| **8** | **Distinctiveness, Signature Moment & DNA Purity** — Instantly recognizable style slice + 1 coherent Primary DNA (≤ 1 compatible micro-gene); one authored Signature Moment (80/20 rule); zero Frankenstein clashes; passes Logo-Off test. | Indistinguishable generic site or Design-System Frankenstein mashup (e.g., `0px` grid + `48px` bouncy pills). | Recognizable category, but timid execution or lacks a memorable Signature Moment. | 100% faithful to one style slice + coherent DNA with a clear Signature Moment and zero foreign leaks. | Publication/flagship-grade identity that stands out immediately among domain peers. |
| **9** | **Interactive Fit, States, Accessibility & Motion** — Productive vs. Expressive & Spatial vs. Effect motion split (`≤ 500ms`, zero-overshoot opacity/color, `prefers-reduced-motion`, direct pause on looping media); `Subtle`/`Bold` emphasis, `currentColor` State Layers, dual-ring inset `:focus-visible`, inverted dark-mode pastel CTA ink; `30%–38%` horizontal peek; clean `390px` mobile chrome. | Overflow on mobile, white text on pastel dark CTA, amputated carousels, missing focus rings, jarring bounce, or unreadable controls. | Functional controls, but uncalibrated motion or incomplete focus/state emphasis tiers. | Crisp state matrix, inset focus rings, calibrated dual-mode timings, clean mobile collapse. | Tactile, calm causality with rock-solid accessibility and zero-latency control feedback. |
| **10** | **Anti-Template & Token Economy** — Zero unexempted AI-template clichés (blue-purple/neon cyan, empty beige, rainbow badges, uniform pill cards, meta-copy leaks); every token survives the 3-question cut (*What does it add? Does it strengthen the mood? Does it clarify focus?*). | Unmotivated template reflexes, rainbow icon spam, or internal token/CSS jargon leaked into copy. | Avoids worst clichés, but retains mild template habits (uniform 3-column pill cards or stray accent dots). | Zero unexempted clichés; every bold choice justified in Step 1 Brief. | Total restraint mastery; zero redundant tokens, zero template residue. |

---

## 3. Mandatory Audit Report Template

```markdown
## Visual Audit Summary
- **Audit Script Gate**: PASS / FAIL (`P0: 0 | Warnings: X`)
- **Viewports Verified**: Desktop 1440×900 (Top / Mid / Grayscale / Blur) + Mobile 390×844
- **Total Score**: XX / 50 | **P0**: 0 | **P1**: 0 | **Verdict**: PASS / ITERATE

### Top 3 Weakest Visual Points Observed (Mandatory Before Scoring)
1. ...
2. ...
3. ...

| # | Dimension | Score | Observed Fact (from Screenshot) | Root Aesthetic Cause | Executable Fix (if < 5) |
| :--- | :--- | :---: | :--- | :--- | :--- |
| 1 | Visual Cohesion | /5 | ... | ... | ... |
| ... | ... | ... | ... | ... | ... |
| 10 | Anti-Template | /5 | ... | ... | ... |
```
