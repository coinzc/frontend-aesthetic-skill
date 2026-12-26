# Context-Driven Color Decision Engine & Conditional Guardrail

**Never memorize "luxury hex codes." Always derive colors from context, light, materiality, area budget, and cultural semantics.** This file is the single source of truth for Step 1 color selection.

---

## 1. Mandatory 7-Factor Context Diagnostic

Resolve all 7 factors concisely before authoring any color token:

| # | Context Factor | Question to Resolve | Color System Output |
| :--- | :--- | :--- | :--- |
| 1 | **Product Positioning** | Utility tool, luxury/editorial, museum/gallery, artisanal consumer, or avant-garde? | Sets **Carrier Polarity** (*Neutral Showcase* vs. *Mood Declaration*) & chroma restraint |
| 2 | **Brand Temperament** | Warm tactile, austere precision, objective rational, operational calm, or provocative? | Locks `--neutral-h` temperature, chroma ceiling, and Primary Contrast axis |
| 3 | **Target Audience** | Collectors/executives, developers, daily operators, mass market, or creatives? | Calibrates whitespace-to-color density and sustained-reading legibility headroom |
| 4 | **Page Content** | Long-form reading, multi-color artworks, dense telemetry/tables, or single-screen brand hero? | Sets contrast margin, halation dampening, and semantic hue cap (`≤ 6` discrete hues) |
| 5 | **Visual Style** | Commit to **one** isolated style slice (`styles/*.md`) | Locks area budget, boundary economy, shadow regime, and exclusions |
| 6 | **Imagery & Materiality** | Sunlit photography, cold machined metal, raw clay/paper, print ink, or pure data/type? | Triggers **Ambient Light Sync**: align neutrals, shadows, and scrims to actual light temperature |
| 7 | **Usage Environment** | Bright daytime office, dim dark-room coding, outdoor mobile, or gallery display? | Chooses light/dark polarity, dark-mode chroma dampening, or light-mode value deepening |

**Physical/Cultural Color Origin Statement**: Declare a 1-line real-world anchor before tokens (e.g., *"autumn travertine side-light + unbleached washi + celadon ash glaze"* or *"Prussian architectural blueprint slate + archival mustard ochre + warm chalk"*).

---

## 2. Conditional Anti-AI-Template Guardrail

Never default to these overused AI reflexes. **None are banned absolutely—they are forbidden only when detached from real domain, light, or material justification:**

| AI Reflex | Default Failure | Sole Valid Exemption | High-Craft Context Replacement |
| :--- | :--- | :--- | :--- |
| **Blue-purple / pink-purple tech gradients** | Instant generic-template signal; sRGB midpoints turn muddy grey | Explicit spectral/optical art, music festival, or light-medium identity interpolated `in oklch` | Domain-true materiality: deep slate + calibrated cyan/amber, or charcoal + mineral signal |
| **Fluorescent electric cyan / neon glow everywhere** | Overstimulates dark-adapted eyes, triggers halation, feels gamified | Explicit hard-light RGB exhibition theme or critical live alert | Dampen dark-mode accent chroma (`C = 0.11–0.15`) so dark-ground contrast makes it glow like a jewel |
| **Semantic-free gradient backgrounds & rainbow icons** | Destroys figure-ground clarity and breaks color-association focus | Directional lighting scrim over photography or stepped continuous data scale | 2–4 discrete `oklch()` lightness planes + single gravity-locked focus accent (`1%–5%`) |
| **Mechanical monochrome OR default "fake-luxury beige"** | Confuses blandness or cliché beige-black with prestige | Pure achromatic only for `Swiss`/`Gallery`; warm paper only when paper/stone/organic craft fits | Uncommon orthogonal palettes grounded in domain culture (Section 3) |
| **Contextless floating UI colors (Collaging)** | UI hue/light clashes with photos, turning cards/buttons into pasted stickers | **Zero exemptions** — UI neutrals & shadows must share image/material light logic | Sync `--neutral-h` and tinted shadows to ambient light; keep dark shadow detail (`L ≥ 0.13`) |

---

## 3. Six Proven Non-Template Palette Architectures

1. **Orthogonal 3–4 Role Economy**: Drop redundant near-intensity hues. Give each color a distinct lightness, chroma, and job: Canvas `65–85%` (or `50–65%` in dense Product UI) / Structural Plane & Ink `12–24%` / Primary Voice `3–8%` / Focus Counterpoint `1–4%`.
2. **Respect Nonlinear Peak-Chroma Lightness**: Keep yellow/ochre/amber luminous (`L = 0.68–0.84`), Prussian blue/plum/forest deep (`L = 0.22–0.46`), and terracotta/coral mid-range (`L = 0.52–0.66`). Uncommon pairings look muddy when forced outside their natural lightness comfort zone.
3. **Six High-Craft Architectures**:
   - **Mid-Value Dual-Polarity (`Black + One`)**: A middle-value voice color (e.g., deep mustard ochre `L ≈ 0.72–0.76`) hosting **both** dark ink and light ink, doubling typographic range.
   - **Warm + Cool Completeness (`Black + Two`)**: One warm + one cool muted voice (e.g., terracotta-vermilion + Prussian slate) creating balanced completeness without clutter.
   - **Near Complements**: Offset true complements by `20°–35°` (e.g., rose-coral + deep aubergine-plum; burnt persimmon + deep petrol) for rich tension without vibrating borders.
   - **Analogous Naturals**: Three desaturated adjacent earth/botanical hues (raw oat, aged olive-moss, fired clay) over warm paper.
   - **Black Is a Color**: Rich charcoal/obsidian planes act as primary chromatic actors while `≤ 3%` restrained jewel amber/gold leads the eye effortlessly against dark calm.
   - **Quiet Environmental Ground + Color Rhyme**: `75%+` calm architectural neutral anchored by a single unexpected accent echoed across 2–3 semantically linked points.
4. **Ambient Light, Receptor Physiology & Color Gravity**:
   - **White-Ground Bleaching vs. Dark-Ground Glow**: Large bright canvases bleach accents—deepen light-mode accents to `L = 0.42–0.54` so they read solid. Dark grounds let surrounding receptors rest—dampen dark-mode accents to `C = 0.11–0.15` so they glow cleanly without glare.
   - **Color-Association Gravity**: Identical salient hues link elements faster than identical shapes. Lock the primary focus accent exclusively to semantically related action/state anchors—never leak it onto decorative footer dots or random icons.
   - **Mid-Value Strip CTA Guard**: When placing a chromatic CTA button onto a mid-value feature band (`L ≈ 0.72–0.76`, e.g., archival ochre), deepen the CTA fill to `L ≤ 0.52` to preserve both `ΔL ≥ 0.22` grayscale separation and `≥ 4.5:1` AA white-text contrast.

For post-render verification (Logo-Off test, Grayscale/Blur checks, and 3-question token cut), follow [`evaluation/audit-rubric.md`](../evaluation/audit-rubric.md).
