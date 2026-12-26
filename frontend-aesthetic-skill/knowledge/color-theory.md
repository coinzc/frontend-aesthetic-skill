# Color Physics — Executable Perceptual Laws

Core perceptual rules governing how colors interact on screen. For Step 1 context-driven palette selection, anti-template guardrails, and uncommon palette architectures, read [`color-decision-engine.md`](color-decision-engine.md).

## 1. Relativity & Surface-Contextual Consistency
- **Perception beats hex identity**: Every background subtracts its own hue and lightness from elements placed on it. Calibrate semantic tokens per surface (`--accent-on-light`, `--accent-on-dark`, `--accent-on-tinted`) so elements *feel* identical across grounds.
- **Pre-tinted neutral scales**: Pure mathematical grey (`C = 0`) turns greenish/bluish beside warm hues and muddy beside saturated blocks. Bind the entire neutral scale (surfaces, hairlines, muted text, ink) to one subtle `--neutral-h` (`oklch C: 0.006–0.015`) aligned with canvas temperature. Exception: strict Gallery/color-grading shells keep `C = 0` and eliminate chromatic UI clutter.
- **Simultaneous contrast decoupling**: Simultaneous contrast peaks at equal lightness. Separate muted text or icons on colored banners from the banner lightness by `ΔL ≥ 0.30` and share a trace of the banner hue.
- **Tile isolation**: Surround small colored tags, swatches, or thumbnails with neutral breathing space so neighboring saturated hues do not contaminate one another.

## 2. Lightness Hierarchy & Boundary Guardrails
- **Build in grayscale first**: Lightness carries structure, weight, and hierarchy; hue adds mood and semantic distinction. Confirm the 5–6 tier hierarchy (canvas → raised surface → hairline → muted meta → body → heading/CTA) separates cleanly under `grayscale(1)`.
- **Dual boundary guardrails**:
  - Maintain `ΔL ≥ 0.35` for small colored text on colored ground and `ΔL ≥ 0.25` for large adjacent shapes to prevent **vibrating borders** and **equal-lightness boundary melt** (equal-luminance complements dissolve edges and visually round off crisp corners).
  - Keep functional borders, inputs, and muted labels at `ΔL ≥ 0.08` from their ground (and `≥ 3:1` contrast for interactive UI controls) to prevent **vanishing boundaries**.
- **6-hue categorical recognition cap**: For spatially separated charts, legends, or status badges relying on visual memory, cap categorical hues at **≤ 6**; differentiate additional series via shape, pattern, stroke style, or direct labels.
- **Logarithmic perceptual steps & headroom**: Brightness perception is logarithmic. Step elevation planes evenly in `oklch()` (`ΔL ≈ 0.04–0.06`) instead of stacking linear `rgba()` overlays. Anchor dark canvases at `L = 0.160–0.175` (deepest sunken wells `L ≥ 0.132`, never `#000`) and warm editorial light canvases at `L = 0.96–0.98` so raised and sunken states retain headroom.

## 3. Contrast Axis Convergence & Area Dominance
- **One primary + one secondary contrast**: Choose from the 7 contrast axes (Hue, Light-Dark, Cold-Warm, Complementary, Simultaneous, Saturation, Extension) and quiet the rest. Uncontrolled multi-contrast pages look noisy.
- **Quantity is a quality**: Establish a clear Dominant Ground (`65%–85%` in editorial/marketing; `50%–65%` in dense Product UI), Structural Surface & Ink (`10%–25%`), and disciplined Focus Accent (`1%–5%`).
- **Defensive intensification**: A tiny high-chroma accent embedded in a large restrained field commands sharper authority than oversized blocks of the same color.
- **Lightness-area inverse**: High intrinsic-lightness hues (yellow, lime, bright amber) dominate at tiny area; low-lightness hues (deep navy, charcoal, plum) carry large fields effortlessly.

## 4. Intrinsic Lightness, Hue-Shifted Shading & Perceptual Gradients
- **Respect natural hue brightness**: Pure yellow peaks near `L ≈ 0.88`; pure blue/violet peaks near `L ≈ 0.45–0.52`. Always pair bright yellow fills with deep charcoal/bronze ink, never white text.
- **Hue-shift when darkening or tinting**: Mixing raw black (`rgba(0,0,0,x)`) turns yellow into sickly olive and deadens blue; mixing raw white cools warm tones. When darkening yellow/amber, rotate hue warmer (`h: 95° → 55°–65°`, rich bronze/caramel); darken red toward crimson/burgundy; darken cyan toward deep cobalt.
- **Perceptual gradient paths**: Use `linear-gradient(in oklch ...)` for cross-hue gradients so color transitions stay clean instead of dipping through a muddy sRGB grey center.
- **Dark-mode red lift**: Deep reds visually sink on dark backgrounds; lift dark-mode danger/error reds to `L ≈ 0.68–0.72` with a slight warm shift (`h ≈ 24°`).

## 5. Boundaries, Depth Polarity & Dense-Line Assimilation
- **Depth polarity reverses with ground**: On dark grounds, **lighter** planes advance forward (elevated cards/modals step upward in `L`); on light grounds, **darker** elements advance while pale tints recede. Never rely on warm-vs-cool hue alone for UI depth.
- **Soft vs. hard boundaries**: Use borderless soft steps (`ΔL ≈ 0.02–0.04`) for sibling grouping and crisp `ΔL` jumps or single-sided hairlines for distinct functional tiers. Leave three sides open wherever a single hairline suffices.
- **Film-color scrims**: Over photography, apply a tinted directional gradient scrim that transposes underlying tones downward cleanly instead of placing opaque black boxes behind text.
- **Bridging vs. deliberate clash**: Harmonize restrained palettes by sharing one subtle secondary tint across hues; avoid accidental warm-red vs. cool-red clashes, reserving intentional borderless chromatic clash for expressive posters or critical alerts.
- **Scale split — Contrast vs. Assimilation**: Large adjacent blocks push each other apart (simultaneous contrast), whereas thin `1px` rules, fine type, and dense grids visually pull their surroundings toward their own tone (assimilation). Compensate small colored text/icons with extra lightness/chroma, and keep dense internal table/grid lines at `6%–12%` opacity (horizontal only where possible) so grids never darken or wash out the surface.
- **2–4 discrete lightness planes + recurring pattern**: Consolidate backgrounds into 2–4 clean lightness steps (no isolated dark holes floating on a white page). Repeat the focus accent across 2–4 spatially separated, semantically linked coordinates to weave a quiet visual skeleton.
