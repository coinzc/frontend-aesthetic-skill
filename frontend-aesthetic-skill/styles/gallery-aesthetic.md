# Style Slice: Gallery Aesthetic

**Visual Spirit**: Architectural white-cube / museum neutrality, radical chromatic restraint, absolute deference to exhibited works, curatorial precision.

**Recommended Layout Archetypes**: *Gallery Plate Sequence* (primary), *Index-First Catalogue / Ledger*.

## Color Grammar
- **Strict Neutral Showcase Law**: The page shell exists to display multi-color artworks, photographs, or objects **without distorting their perceived hues through simultaneous contrast**.
- **Contrast Strategy**: Primary = `Light-Dark` strictly achromatic (`C = 0` or `C ≤ 0.002`) so exhibited works supply 100% of the chromatic voice.
- **Area Budget**:
  - Pure achromatic gallery wall (`oklch(0.985 0 0)` white cube, `oklch(0.945 0 0)` cool plaster, or `oklch(0.145 0 0)` dark exhibition room): `80%–88%`.
  - Objective black/charcoal wall-label ink (`oklch(0.15 0 0)`) and neutral secondary metadata (`oklch(0.46 0 0)`): `12%–20%`.
  - Shell chromatic accent: **`0%` (strictly achromatic)**—or at most a `≤ 0.5%` exhibition status dot; never wrap colorful artworks in colored page banners or brand-tinted buttons.

## Typography Grammar
- **Casting**:
  - Single objective **Neo-Grotesque** (`--fallback-swiss`, *Neue Haas Grotesk*, *Helvetica Neue*, *Inter*) or understated archival museum serif for exhibition titles, paired with crisp **Tabular Mono** (`--fallback-mono`) for catalog numbers (`CAT. 01`), dimensions (`mm`), and dates.
- **Wall-Label Discipline**: Keep UI chrome small, quiet, and ultra-legible (`12px–15px`) so captions behave like physical museum plaques rather than competing headlines. Enforce `tabular-nums lining-nums` across all catalog specs and edition counts.

## Composition, Space, Light & Motion
- **Quiet Architectural Frame**: Maintain calm orthogonal alignment so exhibited artworks carry all internal visual tension. Surround each piece with generous isolation whitespace and wide decoupled gaps so neighboring works never fight over shared borders.
- **Materiality & Motion**: Flat, unornamented gallery wall; artworks sit cleanly flush or with ultra-subtle contact shadow only (never glowing frames, thick rounded card boxes, or colored gradients). Keep the viewing frame stationary with whisper-quiet opacity/focus transitions (`160–240ms`, zero parallax wobble).
- **Photographic & Imagery Grammar**: Render exhibited artworks at 100% faithful original color, long tonal range, and **exact native aspect ratio** (never `object-fit: cover` amputating active artwork edges, never CSS color filters or floating badge stickers over artwork pixels). Unify framing mounts across adjacent cards so letterboxed bars never clash beside full-bleed plates.

## Style Guardrails (What Breaks Purity)
- **Protect purity by keeping out**: Strongly tinted page backgrounds that induce simultaneous-contrast color casts on artworks, loud brand-colored CTA bars, decorative display fonts that out-shout the artwork, heavy blurred drop shadows, rounded SaaS widget cards, crude geometric SVG placeholders posing as artworks, and theatrical scroll-bounce effects.
