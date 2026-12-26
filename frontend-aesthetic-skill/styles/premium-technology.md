# Style Slice: Premium Technology

**Visual Spirit**: Optical instrument precision, dark-room calibration, high signal-to-noise ratio, engineered calm.

**Recommended Layout Archetypes**: *Dense Application Workbench*, *Asymmetric Split Hero* (paired with authentic telemetry/UI, never decorative clipart), *Index-First Catalogue / Ledger*.

## Color Grammar
- **Contrast Strategy**: Primary = `Light-Dark` (dark charcoal elevation planes obeying dark-ground depth polarity: **lighter = closer**) | Secondary = `Saturation + Extension` (`94%+` cool pre-tinted dark neutrals framing `2%–5%` calibrated signal accent).
- **Area Budget**:
  - Base dark canvas (`L = 0.160–0.175`, cool neutral `C: 0.008–0.012, h: 250–265`, **preserving downward headroom** to `L = 0.132` for concave code/input wells without 2.2-gamma black crush): `70%–80%`.
  - Elevated planes stepped evenly in `oklch()` (`raised L ≈ 0.214`, `overlay L ≈ 0.266`) + halation-calibrated soft-white ink (`L ≈ 0.90–0.935`, muted `L ≈ 0.62–0.65`): `16%–25%`.
  - Single precision signal accent (calibrated cyan-blue, amber-laser, or emerald telemetry—derived from product domain, never defaulting blindly to purple-neon; keep chroma `C = 0.11–0.15` on dark grounds): `2%–5%`.
- **Dark-Room Physics**:
  - Lift dark-mode error/warning reds to `L ≈ 0.70, h ≈ 24°` so they do not sink visually.
  - Keep dense grid/hairline borders subtle (`oklch(0.92 0.01 255 / 0.08–0.12)`) so bright white lines do not optically wash out dark panels.
  - Use `in oklch` interpolation for any subtle luminous accent gradient; never cross sRGB muddy grey.

## Typography Grammar
- **Casting**:
  - `Display & Utility`: High-precision **Neo-Grotesque or Geometric Sans** (*Inter*, *Geist*, *Plus Jakarta Sans*, *Space Grotesk* for restrained display only).
  - `Telemetry / Code / Specs`: Crisp **Monospace** (*JetBrains Mono*, *IBM Plex Mono*) sized at `0.875em` inline to match sans x-height.
- **Halation Compensation**: Soften dark-mode body text to `oklch(0.89–0.92 0.008 255)` rather than blinding `#FFFFFF`; avoid `100–200` weights; use `-webkit-font-smoothing: antialiased` and `font-optical-sizing: auto`; pair `600` headings with `400` body.
- **Scale & Micro-craft**: Display headings tight (`line-height: 1.02–1.08`, `letter-spacing: -0.03em`), body comfortable (`15px–16px`, `line-height: 1.55–1.62`), mandatory `tabular-nums lining-nums` + slashed zero (`font-feature-settings: "zero" 1` where supported) on every metric, latency readout, price, and version tag.

## Composition, Space, Light & Motion
- **Elevation, Concavity & Relative Glow**: Cap static depth at 2–3 `oklch()` layers, pairing convex raised panels (`inset 0 1px 0` single top-light rim + deep indigo tinted shadow) with concave sunken readout/code wells (`--surface-sunken`). Keep glowing signals texture-free with restrained local ambient bounce; apply glassmorphism strictly across scrolling heterogeneous boundaries.
- **Motion Physics**: Tier durations strictly by scale (`140ms / 220ms / 340ms`), zero-overshoot `ease-out` enter / `ease-in` exit, upward overlay reveals (`translateY(6px) scale(0.97)`), and zero-latency direct feedback.
- **Photographic & Imagery Grammar**: Pair **Active geometric frames** with controlled architectural/studio light preserving rich low-value dark shadow detail (`L ≥ 0.13`), crisp macro hardware or macroscopic system clarity, and strict light-sync—never generic glowing holographic AI brains.

## Style Guardrails (What Breaks Purity)
- **Protect purity by keeping out**: Pure `#000000` locked backgrounds with collapsed dark surfaces, stacked linear `rgba(255,255,255,0.05)` foggy overlays, harsh `border-white/30` glowing boxes, blinding pure-white bold body text, gratuitous purple-pink AI-template glows, and uncalibrated Light Mode hex accents pasted onto dark cards.
