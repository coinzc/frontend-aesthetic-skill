# Reference: Structural Anti-Patterns & Real Browser Failure Compendium

Two layers of defense: **Part A** covers non-color structural, typographic, and asset anti-patterns (for conditional color anti-patterns, see [`knowledge/color-decision-engine.md`](../knowledge/color-decision-engine.md)); **Part B** catalogs **10 real visual/engineering defects** caught exclusively by rendering pages in real browsers.

---

## Part A — Structural, Typographic & Asset Anti-Patterns

| # | Anti-Pattern | Why It Fails | Valid Exemption | High-Craft Alternative |
| :--- | :--- | :--- | :--- | :--- |
| **AP-01** | **Reflexive Split-Hero + 3-Card Convergence** | Stamping "top bar + left text / right visual box + 3 equal cards" onto every project produces a recognizable AI layout cliché even with great colors | When text and a **real** visual artifact genuinely hold equal narrative weight, paired with varied lower bands | Pick intentionally from the 7 archetypes in [`knowledge/layout-archetypes.md`](../knowledge/layout-archetypes.md) and vary pacing across sections |
| **AP-02** | **Crude Geometric SVG Posing as Photography or Art** | Hand-coded flat SVG bottles, vases, faces, or abstract blocks inside gallery/editorial hero boxes immediately shatter perceived craft | Precision technical schematics, architectural cutaways, or real data charts | Use real imagery, art-directed generated imagery, or pivot to a type/index/data archetype (`photography-and-framing.md` §4) |
| **AP-03** | **Sticker-Style Collaging & Raw Opacity Washout** | Floating tags/buttons over artwork pixels split visual planes; setting `opacity < 1` on text containers kills readability | **Zero exemptions** | Sync UI neutral hue & shadows to imagery; move labels below frames; use 100%-opaque text over alpha-tinted scrims or graphic transparency |
| **AP-04** | **Homogenized Pill-Card Templates & Triple Boundary Clutter** | Wrapping every data type in identical `rounded-2xl` cards with background + border + heavy shadow creates visual bloat | Playful tactile consumer brand where soft capsule geometry is theme-wide | Match container geometry to function (hairline ledgers, flat bands, clean tables) and use **one** primary boundary cue per container |
| **AP-05** | **Typographic Crime Cluster** | Near-twin sans pairings (`Inter` + `Roboto`), Didone hairlines at `13px`, loose `1.5` leading on `64px` headlines, centered 6-line prose, straight ASCII quotes `""` in pull-quotes | **Zero exemptions** | Max 2 contrasting families + tabular mono; tight display leading (`0.95–1.08`); flush-left `55–68ch` prose; genuine curly punctuation |
| **AP-06** | **Design System Frankenstein Mashup** | Mixing incompatible system genes on one screen (e.g., Carbon `0px` grids + M3 `48px` bouncy pill buttons + Apple frosted glass inside dense data cards + triple elevation shadow regimes) | **Zero exemptions** | Commit in Step 1 to **1 Primary DNA + ≤ 1 compatible micro-gene**, 1 Radius Family (concentric), and 1 Elevation Regime (`design-dna-engine.md`) |
| **AP-07** | **Dark-Mode White-on-Pastel CTA & Sticker-Crowded Media** | Pasting white button text onto dark-mode lightened pastel accents (collapses contrast `< 3:1`) or stamping labels across card artwork pixels | **Zero exemptions** | Invert lightened dark-mode fills to deep dark ink (`L ≈ 0.16–0.22`, *Material 3*); move card titles cleanly below artwork frames (*Apple HIG*) |

---

## Part B — 10 Real Browser-Caught Engineering Pitfalls

Every defect below **passed static code inspection** and was caught only by real browser screenshots and grayscale/blur checks:

1. **CSS Nav-Link Specificity Hijacking CTA Contrast (P0)**
   - *Symptom*: Primary CTA button inside `<nav>` rendered dark-grey or dark-brown text on a dark/saturated button fill.
   - *Cause*: `.nav-links a { color: var(--ink-muted); }` matched equal or higher specificity than `.btn-cta { color: #fff; }`.
   - *Guardrail*: Always scope nav links with `.nav-links a:not(.btn-*)` AND declare `.nav-links a.btn-* { color: var(--accent-on-fill); }`.

2. **Dark-Mode Low-Luminance Black Crush (P1)**
   - *Symptom*: Recessed telemetry/code well at `oklch(0.118 ...)` collapsed into indistinguishable flat black on 2.2-gamma displays.
   - *Cause*: Below `L ≈ 0.13`, display gamma compression erases tonal step perception.
   - *Guardrail*: Keep deepest concave dark wells at `L ≥ 0.132` (`canvas 0.165 / raised 0.214 / overlay 0.266`) plus a subtle `5%–6%` inner rim.

3. **Mid-Value Feature Band CTA Grayscale Merge (P1)**
   - *Symptom*: Warm terracotta CTA (`L = 0.585`) on a mid-value mustard ochre band (`L = 0.735`) vanished into mid-grey under `grayscale(1)` (`ΔL = 0.15`) and fell below AA `4.5:1` for small white label text.
   - *Cause*: Hue contrast masked insufficient luminance separation.
   - *Guardrail*: Deepen chromatic CTAs on mid-value (`L = 0.72–0.76`) bands to `L ≤ 0.52` (`ΔL ≥ 0.22`, AA `> 5.4:1`).

4. **Mobile `390px` Header Wrapping & Grid `1fr` Horizontal Overflow (P0)**
   - *Symptom*: Brand, nav links, and CTA wrapped into 2-line collisions; `grid-template-columns: 1fr` pushed past `390px` because default `min-width: auto` let wide display text or tables expand the track.
   - *Guardrail*: Always use `minmax(0, 1fr)` + `.grid > * { min-width: 0; }`, apply `white-space: nowrap; flex-shrink: 0;` to header brand/CTA/pills, and hide `.brand-sub` & secondary nav links below `640px`.

5. **Desktop Horizontal Scroll Amputation (P1)**
   - *Symptom*: Next card in a horizontal scroll strip clipped near ~70% width (looking awkwardly cut off instead of inviting scroll).
   - *Guardrail*: Tune card width + gap against container inset so the peeking card exposes **~30%–38% mid-body**.

6. **Windows Offline `NSimSun` Monospace & `SimSun` Bitmap Fallback (P1)**
   - *Symptom*: Bare `monospace` resolved to Windows `NSimSun` (jagged serif-mono) in CJK locales; `SimSun` rendered aliased bitmaps at editorial display sizes.
   - *Guardrail*: Always prepend `"Cascadia Mono", "Consolas"` for monospace and `"STSong"` before `"SimSun"` for offline Windows CJK editorial serif.

7. **CJK 2-Character Orphan Tails in Headlines & Quotes (P2)**
   - *Symptom*: Poetic headlines/subheads dangled 2 lonely characters onto a trailing final line.
   - *Guardrail*: Pair `text-wrap: balance` (headlines) / `text-wrap: pretty` (leads/quotes) with calibrated `clamp()` sizing and `max-width: 28em`.

8. **Inline Background Highlight Clipping Tight Negative-Leading Display Type (P2)**
   - *Symptom*: An inline `background` box inside `line-height: 0.84` display text protruded vertically and sliced the line above.
   - *Guardrail*: Never apply inline `background` highlights inside negative-leading (`< 0.95`) display stacks; position independent block/absolute color bands behind the text layer.

9. **Floating Badges Over Artwork Pixels & Mixed Mount Rhythm (P2)**
   - *Symptom*: Dark index tags stamped atop historical murals obscured artwork details; mixing black-letterboxed `object-fit: contain` cards beside full-bleed bright murals broke adjacent visual rhythm.
   - *Guardrail*: Keep artwork pixels 100% unobstructed (move indices into below-frame plaques), calibrate bright plates subtly to gallery lighting (`brightness(0.91)` resting → `0.99` hover), and keep mount proportions consistent across adjacent cards.

10. **Design-System Meta-Copy Leakage & Color-Gravity Dilution (P2)**
    - *Symptom*: Footers/captions leaked raw internal notes (`OAT H84`, `multiply-blended`) into live page copy; static footer dots reused the primary CTA accent hue.
    - *Guardrail*: Write 100% authentic domain copy with zero design-system jargon, and reserve the primary focus accent exclusively for semantically linked interactive anchors.

11. **Static Table Column Accent Leak & Unit/Single-Char Orphan Wrap (P2)**
    - *Symptom*: Every row in a static specification table painted its non-interactive category label in the primary CTA accent color (diluting CTA focus gravity), while tight equal-width columns wrapped trailing units (`kHz)`, `ch)`) and single CJK characters onto lonely second lines.
    - *Guardrail*: Keep non-interactive table category labels in calm muted neutral ink (`--ink-muted`), assign explicit column widths (`colgroup` / `grid-template-columns`) matched to data length, and bind values + units with non-breaking spaces (`16&nbsp;kHz`).

12. **Native `<select>` Chrome Leak, Canvas ASCII Punctuation & Mobile Pricing Vertical Stack Bloat (P2)**
    - *Symptom*: Custom-styled forms left the browser's raw OS black `<select>` dropdown arrow unstyled; canvas-drawn UI specimens slipped ASCII `->` instead of typographic `→`; 3-tier comparison tables stacked three tall plan header cards vertically on `390px` mobile (~700px before showing any feature rows); and multi-preset light-mode showcases defaulted to a flat cool-grey midday preset instead of their most emotionally evocative opening anchor.
    - *Guardrail*: Always pair `appearance: none` on `<select>` with a matching custom SVG chevron and generous right padding; apply genuine punctuation (`→`, `—`, `·`) inside `<canvas>` strings as strictly as in DOM text; render mobile 3-tier pricing headers as a compact 3-column summary strip above stacked feature rows; and open multi-mood hero showcases on their warmest, highest-craft signature preset.
