# Photography Framing, Transparency & Visual Asset Fallback

How to frame imagery without collage detachment, use transparency without contrast collapse, and handle projects with no real photography cleanly.

---

## 1. Photographic Four-Factor Grammar

Treat every web image as a bounded visual artifact whose container context rewrites its perceived authority:
1. **Picture-Plane Depth — Opaque vs. Transparent**:
   - **Opaque plane** (even dense texture like foliage, stone, textiles stopping the eye at the surface) → Safe Hero/section backdrop behind overlay typography.
   - **Transparent plane** (strong architectural perspective drawing the eye deep into 3D space) → Keep the vanishing center clear of floating text; frame cleanly or anchor typography in calm off-axis zones.
2. **Framing Mode — Active vs. Passive**:
   - **Active Frame** (composition locks inward from all 4 edges) → Use `0px` or crisp machined corners, preserve true `aspect-ratio`, never blind-crop with `object-fit: cover` (severs edge anchors). Ideal for `Swiss`, `Gallery`, `Premium Technology`, `Modernist`.
   - **Passive Frame / Scroll Economy** (world radiates outward past edges) → Ideal for full-bleed or partial-bleed containers in `Organic`, `Luxury Editorial`, `Japanese Minimalism`, `Contemporary Art`.
3. **Time & Focus**: Align photographic time (*Still* timelessness vs. *Frozen* kinetic energy vs. *Extrusive* gentle motion) and depth of field (*Deep* objective clarity vs. *Selective* isolation) to the declared style slice.
4. **Mental-Space Economy**: Profound emotional depth does not require complex 3D perspective; a solitary tactile object suspended in vast calm void creates immediate contemplative presence.

---

## 2. Anti-Collaging, Pacing & Image-Text Integration
- **Eliminate Collaging**: Never drop uncalibrated white rounded cards, cold blue-grey shadows, or neon buttons over warm photography. Sync UI `--neutral-h`, shadow tint, and ambient brightness to the imagery.
- **Preserve Low-Value Shadow Separation**: Use tinted directional scrims that keep shadow detail readable (`L ≥ 0.13`) rather than crushing dark areas under opaque black overlays.
- **Text-Over-Image Engineering Guardrails**: High-contrast photography carrying typography MUST use one of: (a) directional tinted film-color scrim, (b) opaque high-contrast text plaque, or (c) full-span contrast band.
- **Same-Value Image Edge Guard**: When a light image sits on a light canvas (or dark image on dark canvas), apply a whisper-fine `1px` inset hairline (`oklch(... / 0.08–0.10)`) so edges remain crisp.
- **Uniform Gallery Mount Rhythm**: When displaying multiple artworks of differing aspect ratios side by side, avoid mixing letterboxed black bars on one card directly beside full-bleed bright images on adjacent cards—either unify all cards inside matching museum mat frames or curate compatible aspect ratios per strip.
- **Margin / Bleed Rhythm**: Alternate **Full Bleed** (immersion), **Wide Margin** (museum formality), and **Partial Bleed** (scale + caption room) across long pages instead of repeating identical centered boxes. Protect focal subjects across breakpoints with explicit `object-position`.

---

## 3. Three Regimes of Transparency & Tactile Materiality
1. **Relational Transparency**: Translucent layers only read as transparent when crossing heterogeneous background edges; on flat uniform backgrounds they look faded.
2. **Container Opacity Warning**: Lowering element `opacity` multiplies tonal values and always degrades text contrast. Never lower `opacity` on containers holding text; keep text `100%` opaque over alpha-tinted `backdrop-filter` surfaces with a crisp `1px` light rim.
3. **Graphic Transparency (Zero Contrast Loss)**: Achieve crisp layered depth with **100% opaque** elements—outlined display type (`-webkit-text-stroke`), perforated grid masks, or light-ground `mix-blend-mode: multiply` overprint strips generating a genuine third intersection hue.
4. **Clean Skeleton + Subtle Materiality**: Counter sterile plastic flatness by pairing strict grid discipline with restrained tactile surface cues (`2%–4%` matte grain on paper/clay surfaces, optical typographic texture, or calibrated top-light rims).

---

## 4. Visual Asset Fallback Ladder (When Real Photography Is Unavailable)

Choose assets strictly in this priority order—**never degrade visual credibility with amateur placeholder drawings**:
1. **Tier 1 — Real Domain Assets**: Use authentic product screenshots, curated public-domain photography, or verified brand media calibrated to the page's ambient light temperature.
2. **Tier 2 — Art-Directed Generated Imagery**: When an image-generation tool is available and imagery strengthens the story, brief it using the style's exact lighting, framing, and surface materiality (avoiding generic glossy 3D renders or glowing sci-fi clichés).
3. **Tier 3 — Pure Structural Craft (Offline / No-Image Fallback)**: If no real or generated photography is available, **do NOT hand-code crude geometric SVG bottles, vases, faces, or fake abstract "gallery paintings" to fill a Split-Hero box**. Switch instead to a layout archetype that thrives natively without photography:
   - *Monumental Type Manifesto* (sculptural typography + graphic transparency),
   - *Index-First Catalogue / Ledger* (precision specification tables + hairline grids),
   - *Authentic Technical Diagrams / Data Visuals* (real waveforms, architectural cutaways, live UI telemetry, or interactive controls).
