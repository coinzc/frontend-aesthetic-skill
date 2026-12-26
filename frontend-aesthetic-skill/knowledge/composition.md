# Composition & Structural Expression — Executable Aesthetic Laws

Perceptual balance, visual simplicity, directional tension, and cross-modal unity. For concrete hero and page skeletons, read [`layout-archetypes.md`](layout-archetypes.md).

## 1. Optical Weight & Anisotropy
- **Perceptual balance beats DOM symmetry**: A `1fr 1fr` CSS grid is geometrically equal, not visually balanced. Weigh elements across 7 pooled factors: **distance from center (lever arm)**, **spatial depth**, **size**, **lightness/color** (bright/warm elements expand and weigh more), **intrinsic interest** (faces, KPIs, dense charts), **isolation**, and **compactness/verticality**.
- **Isolation adds weight**: Generous surrounding whitespace magnifies visual authority more cleanly than thicker borders or oversized type.
- **Breathing room & anti-wavering**: Keep container `padding` strictly larger than internal sibling `gap` so content never feels compressed against edges. Anchor focal elements decisively to grid axes or golden splits—eliminate ambiguous "almost centered" placements.
- **Vertical & horizontal calibration**:
  - **Top feels heavier than bottom**: Optical vertical center sits `2%–5%` above geometric center; make bottom padding/margins `15%–25%` deeper than top on covers, cards, and modals. Nudge right-pointing triangle play icons `+0.08em` right to counter directional tip thrust.
  - **LTR left-anchor vs. right-lever**: In LTR layouts, the left side establishes entry identity while the right carries higher visual lever weight. Counter heavy dark visuals or dashboards on the right with decisive left headline mass or isolation space (mirror for RTL).

## 2. Simplicity, Subdivision & Decisive Proportions
- **Count structural features, not element count**: True simplicity minimizes independent alignment axes, spacing scales, angles, and border radii—not content volume. Twelve aligned items read simpler than four misaligned cards.
- **Form-function isomorphism**: Give functionally distinct roles (navigation, prose, telemetry, actions) distinct, truthful structures. Reject uniform rounded card templates that stamp identical boxes onto every section.
- **Eliminate ambiguous ratios**: Never leave weak near-equal splits (`48:52`, near-squares). Commit either to **Leveling** (exact `50:50` / `1:1` rational calm) or **Sharpening** (decisive `1.618:1` / `1.5:1+` asymmetric tension).
- **Subdivision without fracture**: A hard centered vertical divider inside a `1:2` wide banner fractures it into two disconnected squares; use asymmetric splits or bridge both halves with a spanning header. Cluster dense controls into compact **constellations** inside quiet margins.
- **Similarity precedes difference**: Establish a calm sibling baseline before highlighting one featured element (e.g., recommended pricing tier) via 1–2 controlled variables. Bridge extreme display-to-body size jumps with intermediate tiers, and let crisp alignment edges replace redundant borders.

## 3. Tonal Planes, Dynamic Tension & Simultaneous Readability
- **2–4 discrete lightness planes + simultaneous accents**: Consolidate surfaces into 2–4 clean lightness steps (avoid isolated dark holes floating on bright pages). Place the single focus accent at 2–4 spaced semantic coordinates to weave a quiet visual skeleton. Use full-bleed edge contact for architectural stability and margin-surrounded blocks for light interactive objects.
- **Counter sterile minimalism**: Simplicity must serve an active **tension theme**. Keep application shells and navigation calm and orthogonal, while injecting deliberate vitality (scale contrast, asymmetric counterpoint, elongated proportions, bleeding edges, or tightening whitespace rhythm) into focal editorial zones.
- **Counterweighted asymmetry**: Every eccentric or angled focal element requires a counterweight across the global axis; uncountered tilt reads as broken CSS.
- **Single dominant directional artery**: Route visual tension along one coherent direction (never mix conflicting tilted angles). Choose obliqueness deliberately: `0°/90°` orthogonal (Swiss / Modernist / Product UI) → symmetric `45°` (moderate energy) → asymmetric oblique/bleed (Contemporary / Experimental).
- **Simultaneity first**: Static page hierarchy must hold together in **one simultaneous glance**, not rely on fragile assumptions about linear F/Z eye-tracking paths.

## 4. Cross-Modal Unity
- **Anchor on one Expressive Theme**: Visual emotion lives inside perceptual structure—weight, angle, curvature (rigid circular arcs vs. variable-rate organic curves), rhythm, color contrast, and motion physics—and registers faster than literal copy.
- **Prevent emotional split**: Align all 5 channels—**Composition, Form/Radius, Typography, Color, and Motion**—to the same Expressive Theme (never pair warm editorial serif paper with bouncy pill buttons and playful spring hover). Communicate brand character through primary structure rather than decorative cliché icons.
