# Style Slice: Product UI (High-Density Applications & Workbenches)

**Visual Spirit**: Operational calm, effortless scannability at high density, predictable interaction states, zero decorative fatigue during 8-hour work sessions.

**Recommended Layout Archetypes**: *Dense Application Workbench* (primary), *Index-First Catalogue / Ledger*.

## Color Grammar
- **Carrier Polarity**: Strict *Neutral Showcase* (`90%+` unified low-chroma neutral shell) so user data, status badges, and active actions command attention cleanly without visual fatigue.
- **Area Budget**:
  - Neutral application canvas & quiet side-rail (`Light: L = 0.978–0.990 / 0.952`; `Dark: L = 0.165 / 0.145`, unified `--neutral-h: 245–260`, `C: 0.004–0.010`): `55%–68%`.
  - Elevated work surfaces (tables, inspector panels, popovers) + crisp ink hierarchy + subtle `8%–12%` dividers: `25%–36%`.
  - Primary Brand Action (`1` hue) + Four Semantic Status Roles (`Info`, `Success`, `Warning`, `Danger`, kept strictly semantic via [`implementation/interactive-states.md`](../implementation/interactive-states.md)): `2%–6%`.
- **Boundary Economy**: Rely on `1px` low-opacity hairlines (`8%–12%` ink) and subtle tonal plane shifts (`ΔL = 0.025–0.04`) to separate sidebars, toolbars, and tables; reserve elevation shadows strictly for transient overlays (dropdowns, command palettes, dialogs).

## Typography Grammar
- **Casting**:
  - `Interface & Data`: Crisp high-x-height **Neo-Grotesque or Humanist Sans** (*Inter*, *IBM Plex Sans*, *DM Sans*, *Segoe UI Variable Text*, `--fallback-cjk-sans`) with unmistakable `I/l/1` and `O/0`.
  - `IDs, Timestamps, Metrics, Code`: **Tabular Monospace** (*JetBrains Mono*, *IBM Plex Mono*, `--fallback-mono`).
- **Operational Scale & Density**:
  - Compact 4-tier hierarchy: Page Title `18px–22px` (`600`), Panel/Section Header `14px–15px` (`600`), Body/Cell `13px–14px` (`400`, `line-height: 1.45–1.55`), Meta/Table Header `11px–12px` (`500`, uppercase `+0.06em` or sentence case).
  - Enforce `font-variant-numeric: lining-nums tabular-nums` across every table column, counter, metric, and timestamp. Left-align text columns; right-align numeric columns; apply `text-overflow: ellipsis` + full-value title/tooltip on tight cells.

## Composition, Density, States & Motion
- **Structured Density**: Unlike editorial pages (`65%–85%` void), dense apps thrive on **35%–50% crisp, consistent structural channels** anchored to a `4px` spacing grid (`sidebar: 220–260px`, `toolbar: 48–56px`, `table row: 36–44px`, `panel padding: 14–20px`). Keep outer panel padding larger than internal control gaps.
- **Sticky & Scroll Containment**: Lock toolbars and table headers with `position: sticky`; constrain multi-pane overflow cleanly (`minmax(0, 1fr)`, `min-width: 0`) so wide tables scroll inside their own container rather than breaking the viewport.
- **Complete Interactive State Hygiene**: Implement explicit `hover`, `active`, high-contrast `:focus-visible`, `disabled`, `loading` (monochrome skeleton), `empty` (clear next action), and `error` (inline message + icon, never color alone) states per [`implementation/interactive-states.md`](../implementation/interactive-states.md). Meet `≥ 3:1` contrast on input/control borders and `≥ 32px` desktop / `44px` mobile hit targets.
- **Motion**: Instant tactile response (`100–150ms` micro toggles/hovers, `200ms` popovers, `260–320ms` drawers/modals), zero bounce or parallax, full `prefers-reduced-motion` compliance.

## Style Guardrails (What Breaks Purity)
- **Protect purity by keeping out**: Oversized editorial hero banners pushing actual tools below the fold, decorative `rounded-2xl` marketing cards wrapped around every KPI, high-contrast Didone serif headings inside data tables, uncalibrated rainbow status pills, missing `:focus-visible` outlines, and nested white-in-grey-in-white boxes.
