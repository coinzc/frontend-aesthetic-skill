# Typography Intelligence — Executable Aesthetic Laws

Core anatomical, hierarchical, and micro-typographic rules calibrated for modern displays and multilingual (Latin + CJK) interfaces.

## 1. Anatomy, X-Height & Case Scanning
- **Word-shape scanning**: Lowercase ascenders and descenders create rapid word silhouettes. Reserve `uppercase` strictly for short labels, eyebrows, or 1–4 word display posters; set multi-word subheads and body prose in sentence case.
- **Case-tracking law**: Keep lowercase body and headings at `0` or slightly negative tracking (never add positive tracking to lowercase words). Give short `uppercase` labels (`11px–13px`) positive tracking of `+0.06em` to `+0.12em`.
- **Optical x-height calibration**: Nominal `px`/`rem` measures the invisible em-box, not visual size. High x-height sans faces (Inter, Helvetica Neue) appear larger and tighter than low x-height serifs (Garamond, Bodoni). Scale inline `<code>` (`0.875em`) or paired secondary families to match x-height optically.
- **Authentic font cuts**: Set `font-synthesis: none` and load genuine italic and weight files; enable `small-caps` only when the typeface provides true `smcp` glyphs. Never apply mechanical italic to CJK characters.

## 2. Classification Personality & Expressive/Utility Isolation
Cast typefaces by anatomical character rather than arbitrary defaults:
- **Old Style Serif** (EB Garamond, Garamond): low contrast, diagonal stress → warm, literary, timeless prose.
- **Transitional Serif** (Newsreader, Libre Baskerville, Instrument Serif): crisp moderate contrast → editorial authority, contemporary publishing.
- **Modern / Didone Serif** (Bodoni Moda, Cormorant Garamond): extreme hairline contrast, vertical axis → luxury, ceremonial drama (**Expressive Zone `≥ 2rem` only**; hairlines shatter at `14px–16px`).
- **Neo-Grotesque Sans** (Helvetica Neue, Inter, Archivo): neutral, objective, uniform → Swiss rationality, gallery neutrality, precision interfaces.
- **Geometric Sans** (Plus Jakarta Sans, Jost, Space Grotesk, Futura): circular geometry → architectural modernism, clean tech.
- **Humanist Sans** (Source Sans 3, IBM Plex Sans, DM Sans): open counters, subtle modulation → warm clarity, long-form digital reading, Product UI & Organic calm.
- **Monospace** (IBM Plex Mono, JetBrains Mono): technical indices, IDs, timestamps, tabular telemetry.

**Two-Zone Governance**:
- **Utility Zone** (nav, body, forms, pricing, tables, alerts): prioritize **legibility**—open counters, unambiguous `I/l/1` and `O/0`, familiar letterforms, sturdy weights (`≥ 400` at small sizes).
- **Expressive Zone** (hero display, exhibition titles, pull statements): maximize **emotional resonance**—sculptural scale, tight leading, distinct voice—while keeping actionable controls legible beside it.
- **Substrate coupling**: Over photography or video, use sturdy medium-to-semibold weights (`500–700`) over a film-color scrim; keep hairline strokes and `100–200` weights strictly on clean solid grounds.

## 3. Hierarchy Restraint & Weight Span
- **Family cap**: Use **1–2 typefaces** total (single family driven by weight/scale, or clear cross-class pair such as Serif Display + Sans Utility; optionally +1 Monospace for technical metadata). Never pair two near-twin sans-serifs (e.g., Inter + Roboto).
- **3–4 visible tiers per viewport**: `Display (H1)` → `Section (H2)` → `Body` → `Meta / Eyebrow`. Eliminate scattered `1–2px` intermediate font sizes.
- **Golden weight span**: Skip adjacent weights (`500` over `400` looks accidental) and avoid extreme crushing (`900` over `100`). Pair across ~2 steps (`600/700` with `400`, or `500` with `300` on large high-DPI display).
- **Non-size hierarchy**: For C-level subheads, table headers, and dense lists, establish hierarchy at body size via weight jump + stronger ink lightness + generous top margin or uppercase eyebrow rather than inflating sizes.

## 4. Scale-Coupled Leading & Dark-Mode Halation
Scale, line-height, and letter-spacing move inversely:
- **Display headlines (`≥ 48px`)**: tight leading (`0.95–1.10`) + negative tracking (`-0.025em` to `-0.04em`; CJK `-0.01em` to `-0.02em`) for sculptural cohesion.
- **Section headings (`24px–40px`)**: `line-height: 1.15–1.25`, `letter-spacing: -0.015em` to `-0.025em`.
- **Latin body (`15px–18px`, `55–68ch`)**: `line-height: 1.50–1.65`, `letter-spacing: 0`.
- **CJK body (`15px–18px`, `30–40em`)**: `line-height: 1.70–1.85`, `letter-spacing: 0` to `0.01em`.
- **Small uppercase meta (`11px–13px`)**: `line-height: 1.35–1.50`, `letter-spacing: +0.06em` to `+0.12em`.
- **Dark-mode halation compensation**: Emissive white text on dark screens visually blooms thicker. Soften body white to `oklch(0.88–0.92 ...)`, avoid `100–200` weights, keep `font-optical-sizing: auto`, and never copy custom extreme tracking values across different typefaces.

## 5. Alignment Anchors, Measure & Micro-Typography
- **Constant start anchor**: Align all body prose (`> 3` lines) to `text-align: start` so eye return-sweeps hit a fixed vertical line. Reserve `text-align: center` for 1–3 line ceremonial headlines and short pull-quotes.
- **Controlled measure & zero rivers**: Constrain Latin prose to `55ch–68ch` (CJK `30–40em`). Avoid `text-align: justify` on English web columns lacking multi-line hyphenation.
- **Rag & orphan polish**: Apply `text-wrap: balance` to headings/short quotes and `text-wrap: pretty` to body paragraphs. Apply `hanging-punctuation: first allow-end` (with `text-indent` fallback) to large editorial pull-quotes.
- **Restrained paragraph breaks**: Use either a paragraph gap smaller than one line (`0.65em–0.85em`) OR a first-line indent (`1.5em–2em`, omitted on the first paragraph)—never both.
- **Numeric & punctuation discipline**: Apply `font-variant-numeric: lining-nums tabular-nums` to all tables, prices, KPIs, timers, and indices; enable `common-ligatures contextual` in prose/display and disable ligatures in `<code>`/`<pre>`. Use genuine punctuation (`“...”`, `’`, `–`, `—`, `×`, `…`, full-width CJK punctuation in Chinese) in UI copy—straight quotes belong only in code. Size interactive controls with flexible padding so CJK or longer translations never clip.
