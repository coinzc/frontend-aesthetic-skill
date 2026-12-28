# Design DNA Profile: Microsoft Fluent 2 (Atmospheric Focus & Four-State Materiality)

**Source**: Microsoft Fluent 2 Design System (`fluent2.microsoft.design`).
**Best Fit**: Cross-platform SaaS suites, AI workspaces, collaborative productivity apps, calm modern tech product sites.
**Avoid In**: Raw brutalist/contemporary art posters, classic print-first luxury magazines, or `0px` Swiss-industrial monoliths.

## Core Design DNA
1. **Four-State Functional Materiality (`Solid / Mica / Acrylic / Smoke`)**: Assign each visual layer an exact physical job:
   - **Solid** for standard opaque cards and forms;
   - **Mica** for calm persistent app canvases tinted whisper-softly (6%–10% pastel atmospheric bloom) to relieve corporate sterility without hurting legibility;
   - **Acrylic** frosted blur strictly for transient light-dismiss flyouts/popovers;
   - **Smoke** translucent dark scrim solely behind blocking modals.
2. **80/20 Platform Familiarity + One Signature Moment**: Keep 80%–90% of chrome predictable and distraction-free (clean white/charcoal sidebar, `4px` base spacing grid, crisp high-contrast inverted utility CTA), channeling personality into **one memorable focal detail** (e.g., an inline monospace chromatic word in the hero headline or colossal clean typographic stacks over whisper-soft ambient glow).
3. **Key + Ambient Mathematical Shadow Ramp & Luminosity Compensation**: Pair tight directional **Key shadows** (edge definition) with soft diffused **Ambient shadows** (depth separation) across discrete z-steps (`shadow2 / 4 / 8 / 16 / 28 / 64`), adjusting shadow opacity by Rec.709 background luminance (`0.2126R + 0.7152G + 0.0722B`) so depth reads uniformly on tinted and dark planes (`#141414 / #1f1f1f / #292929`).
4. **Pragmatic Calibrated Curvature**: Anchor everyday controls on `4px–8px` (micro badges `2px`, elevated showcase cards `12–16px`, utility pills `9999px`)—approachable and modern without becoming bulbous.
5. **Regular ↔ Filled Dual-State Iconography**: Use outlined *Regular* icons for resting navigation/actions and switch to *Filled* icons on active/selected states (or tiny `12px` read-only status indicators), conveying selection cleanly without color clutter.
6. **Snappy Physics-Grounded Micro-Motion**: Keep everyday hover/focus state changes brisk (`100ms cubic-bezier(0.33, 0, 0.67, 1)`), panel reveals `200–300ms`, scaling duration strictly with element size and travel distance.

## Compatible Micro-Genes
- Pairs cleanly with **Atlassian** `Subtle/Bold` semantic emphasis or **Apple HIG** concentric corner math.
- **Never combine with**: Heavy Neo-Brutalist `0px` hard offset shadows or loud multi-color neon gradients.
