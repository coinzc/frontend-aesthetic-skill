# Design DNA Profile: Google Material Design 3 (M3 Expressive & Tonal Surfaces)

**Source**: Google Material Design 3 (`m3.material.io`).
**Best Fit**: Expressive consumer apps, creative platforms, modern mobile-first/adaptive web apps, warm approachable brand products.
**Avoid In**: Luxury editorial publications, Swiss typographic grids, austere industrial hardware or institutional finance consoles.

## Core Design DNA
1. **5-Tier Tonal Surface Containers (Elevation Without Heavy Shadows)**: Replace gray divider lines and heavy drop shadows with five perceptually stepped, subtly tinted surface planes (`surfaceContainerLowest → Low → Default → High → Highest`) separated by clean gutters. Especially crisp in Dark Mode (warm-tinted charcoal `#1c1b1d` + elevated tinted containers, never dead `#000`).
2. **HCT Role Pairing & Dark-Mode Inverted Ink**: Every filled accent token pairs with an explicit `on-*` ink token guaranteed for contrast. When lightened pastel accents serve as dark-mode primary CTAs (e.g., luminous lavender/cyan/amber), pair them with **deep dark ink** (`L ≈ 0.16–0.22`) rather than failing white text.
3. **Foreground-Derived State Layers (`8% / 10% / 16%`)**: Drive all hover (`8%`), focus (`10%`), press (`10%`), and drag (`16%`) feedback by tinting with the component's own foreground `currentColor`—uniform tactile consistency across every surface color.
4. **Navigation Rail + Generous Bento Framing**: Use a slim `~80–88px` left Navigation Rail with pill active indicators to liberate 93%+ viewport width for large rounded bento modules (`24px` container radius, `48px` / `9999px` high-presence primary pill CTAs). Scale across 5 breakpoints via canonical layouts (*Feed*, *List-Detail*, *Supporting Pane*).
5. **Variable-Axis Expressive Typography & Shape Morphing**: Deploy sculptural, tight-leading display type (`1.0` ratio, finely tuned variable weights like `475` + `opsz`/`GRAD` axes). Optionally morph `border-radius` smoothly (`200ms cubic-bezier(0.2, 0, 0, 1)`) on interactive focus/press states to add tactile warmth.
6. **Spatial vs. Effect Spring Physics + Live Motion Pause**: Decouple spring motion into **Spatial** (position/size: bounded lively bounce `damping 0.6–0.8`) and **Effects** (opacity/color: strictly critical damping `1.0`, zero flicker). Place a visible circular pause control (`||`) directly on looping hero visual canvases.

## Compatible Micro-Genes
- Pairs cleanly with **Apple HIG** concentric radius math or **Fluent 2** `Regular → Filled` rail icons.
- **Never combine with**: IBM Carbon `0px` sharp layouts, Luxury Editorial Didone serifs, or multi-border legacy enterprise grids.
