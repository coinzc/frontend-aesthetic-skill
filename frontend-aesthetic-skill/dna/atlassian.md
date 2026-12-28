# Design DNA Profile: Atlassian Design System (Structured Warmth & Semantic Precision)

**Source**: Atlassian Design System (`atlassian.design`).
**Best Fit**: Collaborative SaaS, project/knowledge/issue workbenches, cross-functional enterprise suites, developer documentation hubs.
**Avoid In**: High-fashion luxury editorials, stark white-cube art galleries, experimental poster manifestos.

## Core Design DNA
1. **Intent-First Token Grammar (`Foundation → Property → Modifier`)**: Encode visual purpose directly into semantic tokens (`color.background.neutral.subtle.hovered`, `elevation.surface.sunken`). Maintain both **Subtle/Subtlest** (low-noise tags, callouts, active sidebar pills) and **Bold** (primary CTAs, urgent alerts) tiers paired with explicit `hovered` and `pressed` modifiers—eliminating visual shouting across dense team UIs.
2. **Four-Plane Semantic Surface Model**: Assign every container a clear physical plane that automatically adapts to Dark Mode:
   - **Sunken**: recessed wells & column backdrops (e.g., Kanban lanes, code/filter trays);
   - **Default**: primary page canvas;
   - **Raised**: elevated interactive/movable cards (stepped lighter in Dark Mode);
   - **Overlay**: highest transient tier strictly for modals, dropdowns, and popovers with dedicated edge-anchored shadow.
3. **Structured Warmth & Hue-Shifted Multi-Hue Scales**: Soften austere `0px` enterprise grids with approachable `4px–6px` control radii (`16px` marketing showcase blocks), light tinted page header strips (`#f8f8f9` transitioning seamlessly into `#fff` content), and subtle `2px` left accent bars inside soft tinted active nav items. Keep 9–10 step categorical hue ramps perceptually clean (rotating dark yellow/orange toward warm amber-bronze, never muddy green-black).
4. **Hero Authority + Metric-Calibrated Typography**: Pair bold high-impact display headlines (`1.04–1.06` tight leading) with crisp compact product body (`14px / 20px`). Fine-tune numeric KPI/metric typography with dedicated intermediate variable weight (`~650`) + `tabular-nums` so numbers anchor dashboards without feeling heavy.
5. **Dual-Tone Spot Illustration Discipline**: Separate product illustrations strictly into **Neutral** (everyday empty states, quiet guidance) and **Colorful** (first-time onboarding, key celebrations/"big wins") so visuals clarify rather than clutter daily workflows.
6. **Micro-Displacement Choreographed Motion**: Author tiny, semantic, zero-distraction transitions (`50–150ms` interactions, `150–400ms` transitions)—e.g., inline form messages sliding just **`2px`** (`150ms`), spotlights scaling **`95% → 100%`** (`250ms`), and sticky nav bars using crisp `blur(10px)` translucency.

## Compatible Micro-Genes
- Pairs cleanly with **Fluent 2** `Acrylic/Smoke` transient layers, **IBM Carbon** `body-compact/long` split, or **Ant Design** `14px/22px` CJK baseline.
- **Never combine with**: Didone luxury serif tables, zero-padding brutalist clashes, or oversized `48px` playful hero bubbles inside workbenches.
