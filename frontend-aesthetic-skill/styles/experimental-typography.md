# Style Slice: Experimental Typography

**Visual Spirit**: Letterforms as monumental architecture and primary imagery, high-tension positive/negative inversion, kinetic print rhythm, paired with an ironclad Utility Safe Zone.

**Recommended Layout Archetypes**: *Monumental Type Manifesto* (primary), *Asymmetric Magazine Spread*.

## Color Grammar
- **Contrast Strategy**: High-tension **2–3 ink print palette** (stark paper bone/chalk + carbon black ink + 1–2 electric or print-spot counter-inks such as Acid Chartreuse, Signal Vermilion, Ultramarine, or Screen-Print Ochre). Color participates directly in letterform planes, figure-ground inversion, and overprint intersections—never timid grey gradients.
- **Area Budget**:
  - Dominant high-contrast print ground (deep carbon black or crisp bone paper): `60%–72%`.
  - Monumental typographic mass & positive/negative inverted bands: `22%–34%`.
  - Sharp spot-ink counter-accent / interactive action anchor: `3%–6%`.
- **Distinct from Contemporary Art**: Contemporary Art collides large chromatic blocks, flash photography, and sculptural posters; Experimental Typography treats **type itself—scale extremes, negative leading, outline transparency, staggered baselines, and optical typographic texture—as the dominant visual protagonist**.

## Typography Grammar
- **Strict Expressive vs. Utility Bifurcation**:
  - `Expressive Typographic Canvas (Hero, Section Numerals, Manifesto Bands)`: Extreme scale ratios (`clamp(4rem, 10vw, 9rem)`), deliberate negative leading (`0.82–0.92`), tight bespoke display tracking (`-0.04em` to `-0.06em`), mixed **solid fill + 100%-opaque outlined Graphic Transparency (`-webkit-text-stroke` / SVG `<text>` stroke)**, vertical/rotated architectural markers, and intentional bleeding crop edges.
  - `Ironclad Utility Safe Zone (Header Nav, Dates, Venue, Pricing, Body Prose, Forms, CTAs)`: Immediately enforces crisp, un-distorted high-legibility Neo-Grotesque + `tabular-nums` Monospace (`≥ 4.5:1` AA+ contrast, standard `1.55–1.65` leading, `0` rotation/overlap). **Experimental low-legibility type must NEVER leak into Utility controls or long reading copy.**
- **Negative-Leading Band Guard**: Never place inline `background` highlights inside negative-leading (`< 0.95`) display stacks (they clip adjacent lines); render independent behind-text bands instead.

## Composition, Space, Light & Motion
- **Accelerating Rhythm & Positive/Negative Inversion**: Deploy stair-step accelerating negative space, diagonal typographic staircasing, overlapping solid/outlined letter layers, and active negative space—always anchored by a crisp grid spine so energy reads as authored choreography rather than broken layout.
- **Materiality & Graphic Transparency**: Flat print-ink crispness, screen-print/risograph `mix-blend-mode: multiply` overprint intersections, and 100%-opaque outlined letterforms crossing high-contrast strips with zero haze. Avoid photorealistic 3D blur shadows or glassy SaaS cards.
- **Photographic & Imagery Grammar**: Treat imagery as high-contrast abstract monochrome/duotone planes, halftone textures, or architectural slices that letterforms actively cut across or interlock with—never drop unedited colorful stock photos beneath busy overlapping text.
- **Motion**: Crisp directional entry aligned with the dominant typographic axis (`140–220ms`, sharp deceleration, zero soft wobble), strictly respecting `prefers-reduced-motion`.

## Style Guardrails (What Breaks Purity)
- **Protect purity by keeping out**: Missing Utility Safe Zone (distorted/overlapping/low-contrast nav, dates, prices, or buttons); blindly applying extreme negative letter-spacing across body copy or incompatible fonts; laying experimental outlined type over noisy multi-color photography; and soft generic drop shadows or rounded pill cards.
