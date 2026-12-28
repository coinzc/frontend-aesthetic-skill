# Design DNA Profile: Ant Design (Algorithmic Tokens & Bilingual Enterprise Clarity)

**Source**: Ant Design (`ant.design`, observed v6.7.5).
**Best Fit**: CJK & bilingual enterprise platforms, data-rich admin/operations consoles, complex multi-step forms, multi-theme SaaS apps.
**Avoid In**: Fine-art galleries, luxury heritage publishing, avant-garde experimental typography sites.

## Core Design DNA
1. **Seed → Map → Alias Three-Layer Algorithmic Tokens**: Drive entire themes from a minimal set of **Seed Tokens** (`colorPrimary`, `borderRadius`, `fontSize`, density scale), automatically computing 10-step tonal **Map Tokens** (anchoring Step 6 as primary AA baseline, Steps 1–2 for subtle fills, Steps 5/7 for hover/active) and high-level **Alias Tokens**. Support composable theme algorithms (`default`, `dark`, and **`compact`** mode for dense monitoring dashboards).
2. **Alpha-Driven Neutral Ink & Dividers**: Express neutral text and borders via black/white opacity steps (`0.88` primary, `0.65` secondary, `0.45` muted, `0.15/0.06` hairline borders) rather than rigid opaque hex greys, allowing text and rules to harmonize automatically over tinted showcase surfaces (e.g., cool ice-tint `#f5f8ff`) and dark themes. *(Still verify AA contrast on tinted grounds and never set `opacity < 1` on whole containers.)*
3. **Bilingual CJK + Latin High-Density Baseline (`14px / 22px`)**: Anchor dense enterprise screens at `14px` with `22px` (`1.57x`) line-height, clean native/AlibabaSans font stacks, authentic full-width CJK punctuation (`「」`, `，`, `。`), and `tabular-nums` on every figure/date/table cell—maximizing legibility and screen density across Chinese and English simultaneously.
4. **24-Column Precision Grid & Tactile Micro-Ledge Controls**: Use a 24-column grid when complex admin layouts require asymmetrical splits (`5:7:12`, `3:15:6`) alongside `4px/8px` spacing ramps and pragmatic `6px/8px` radii. Add an ultra-subtle `0 2px 0` bottom-ledge shadow on flat primary/default buttons to give tactile pressability without heavy elevation clutter, reserving 3-layer ambient shadows for floating cards/dropdowns/modals (Layers 1–3).
5. **Live Interactive UI Canvas as Hero Visual Proof**: On software/tool landing pages, replace vague abstract 3D blobs with a curated, interactive **Live Component Specimen Canvas** framed on a soft tinted studio plate—proving product craft directly through real controls, states, and micro-details.
6. **Crisp Enterprise Motion (`100 / 200 / 300ms`)**: Keep micro-interactions at `100ms`, standard component states at `200ms cubic-bezier(0.645, 0.045, 0.355, 1)`, and overlays at `300ms`—predictable, natural, and fast across repetitive daily tasks.

## Compatible Micro-Genes
- Pairs cleanly with **Atlassian** `Sunken/Raised/Overlay` semantic elevation or **IBM Carbon** dual-ring inset `:focus-visible`.
- **Never combine with**: High-contrast Didone editorial serifs, decorative warm-paper organic arches, or playful bouncy spring physics in data tables.
