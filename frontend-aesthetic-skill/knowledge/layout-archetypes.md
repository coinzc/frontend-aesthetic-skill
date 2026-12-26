# Layout Archetypes & Anti-Convergence Decision Engine

A strong color palette cannot rescue a repetitive wireframe. Never default reflexively to the generic **top bar + left-text/right-box split hero + 3 equal cards** skeleton. Choose **one** explicit page archetype in Step 1 that structurally matches the content and style.

---

## 1. Seven Distinct Page & Hero Archetypes

| # | Archetype | Structural Skeleton | Best-Fit Styles | Key Engineering Move |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Monumental Type Manifesto** | Oversized display typography occupies 60%–80% of the first viewport; zero decorative hero illustration box; utility metadata sits in a tight, high-contrast corner block or ledger bar. | Experimental Typography, Swiss, Contemporary Art | Tight display leading (`0.82–0.98`), cropped or graphic-transparent type layers, ironclad utility strip for nav/dates/CTA. |
| **2** | **Full-Bleed Photographic Immersion** | Edge-to-edge hero photograph (`85–100vh`) with calm translucent nav chrome and bottom/off-axis headline anchored by a subtle tinted film-color scrim. | Luxury Editorial, Organic, Japanese Minimalism | Match scrim tint to ambient photo light (`L ≥ 0.13` shadow preservation); keep focal subject clear of text. |
| **3** | **Index-First Catalogue / Ledger** | Zero promotional hero banner. The first viewport opens immediately into a typographic title strip + structured specification ledger, directory table, or sticky left chapter index. | Swiss, Modernist, Gallery, Technical Docs | Lead with high-value scannable structure: `tabular-nums` index columns, full-bleed horizontal rules, non-size weight hierarchy. |
| **4** | **Asymmetric Magazine Spread** | Strongly uneven horizontal ratio (`1:2.4` or `2.2:1`), floating side-notes or vertical margin labels, deliberate wide breathing void balancing a single focal plate or pull statement. | Luxury Editorial, Japanese Minimalism, Contemporary Art | Counterweight heavy right-side visual mass with isolation whitespace or decisive left headline anchor; avoid `48:52` near-equal splits. |
| **5** | **Gallery Plate Sequence** | Ultra-quiet top wall-label bar (`48–56px`) leading directly into unobstructed, native-aspect-ratio artworks in a wide-margin grid or mid-body peeking horizontal scroll gallery. | Gallery Aesthetic, Luxury Editorial, Portfolios | Zero badges/buttons over artwork pixels; captions sit below frame; horizontal scroll strips expose `30%–38%` of the next item mid-body. |
| **6** | **Dense Application Workbench** | Persistent navigation rail (`220–260px`) + compact toolbar (`48–56px`) + operational workspace (filterable data table, split inspector pane, or live controls) visible above the fold. | Product UI, Premium Technology | Reserve `35%–50%` structured breathing channels rather than editorial voids; enforce `minmax(0, 1fr)`, sticky headers, and crisp row density (`36–44px`). |
| **7** | **Asymmetric Split Hero (Use Deliberately)** | Two-column hero reserved strictly when text and a **real** visual artifact carry equal narrative weight. | Organic, Modernist, Premium Technology | Use decisive golden/asymmetric tracks (`minmax(0, 1.618fr) minmax(0, 1fr)` or partial bleed)—never `1fr 1fr` with a fabricated geometric SVG box on the right. |

---

## 2. Section Pacing & Anti-Monotony Rules

Even after choosing a strong hero, repeating identical 3-column card rows down the page recreates template fatigue. Vary structural rhythm intentionally across vertical bands:
- **Alternate framing modes**: Pair a full-bleed band with a narrow centered prose column (`55–68ch`), followed by a 2-column ledger or a horizontal scroll strip—never stack three consecutive identical 3-card grids.
- **Match container shape to data function**: Render specifications as hairline tables, timelines as indexed rows, quotes as borderless pull statements, and visual plates as unboxed frames. Wrap items in elevated cards only when each item is an independent interactive object.
- **Keep header chrome honest**: Place navigation links and actions in a layout fitting the archetype (inline rail, quiet minimal header, or sticky sidebar)—not every site needs a right-aligned solid-color CTA button in the top-right corner.
- **Protect mobile collapse**: Every multi-column archetype must collapse gracefully at `390px` via `minmax(0, 1fr)` and `.grid > * { min-width: 0; }` with zero horizontal overflow.
