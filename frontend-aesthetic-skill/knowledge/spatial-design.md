# Spatial Depth, Lighting & Perceptual Motion — Executable Laws

Figure-ground governance, elevation economy, single-light shadow physics, and scale-calibrated interface motion.

## 1. Figure-Ground Dominance, Contour Rivalry & Negative Space
- **No screen is purely flat**: Every line, card, or text block triggers figure-ground layering. Protect foreground authority via pooled cues: **surroundedness, smaller area, higher detail density, lower viewport anchor (bottom bars/sheets), brighter/warmer prominence, symmetry, orthogonal orientation, convexity, and relative motion**.
- **Background texture ceiling**: Keep background grids, dot patterns, or grain strictly low-contrast (`≤ 8%` opacity) so texture never steals "figure" status and turns foreground cards into hollow cutouts.
- **Eliminate contour rivalry**: Equal sibling cards sharing a single `1px` seam compete for contour ownership. Decouple them with explicit `gap`, alternating tonal planes, clear elevation overlap, or an intentional full-span architectural wireframe grid.
- **Counter wide-frame collapse**: Large outlined boxes (`> 480px`) lose solidity at their center and feel flimsy; give wide containers a subtle surface lightness shift or internal structural anchors.
- **Negative space & dark view framing**: Audit the blank channels *between* cards as a coherent, evenly spaced subdominant figure. Frame dark embedded views (maps, terminals, video) on light pages with a crisp hairline or toolbar bezel so they do not read as holes punched through the page.
- **Convex vs. concave affordance**: Apply subtle convex lift (raised plane, top edge highlight) to clickable/active objects and concave recession (`--surface-sunken`, subtle inner shadow) to receptive inputs, code blocks, and dropzones.

## 2. Depth Economy, Overlap Integrity & Glassmorphism
- **Cap static elevation at 2–3 layers**: Vision flattens excessive stacking. Never nest a white card inside a grey panel on a white canvas (the inner white box visually punches a hole back to the canvas). Reserve transient overlays (Modal/Dialog) for a clean 2-layer **blurred scrim hiatus** (`backdrop-filter: blur()` + dimmed scrim).
- **Overlap without visual amputation**: In horizontal carousels or scroll strips, never clip the next card along its symmetry center or right at the gutter seam (which looks artificially complete). Expose **~30%–38% mid-body** of the next card so visual completion silently invites horizontal scrolling. Audit sticky/floating layers in both Z-order and flattened 2D silhouette.
- **Perceptual glassmorphism**: A translucent surface only reads as glass when it **crosses heterogeneous background boundaries** (text, edges, color blocks); over empty flat space it looks merely washed out. Keep the glass tint closer in lightness to the foreground panel than the background so it stays anchored in front.
- **Minimum deformation**: Avoid gratuitous 3D perspective warping on 2D UI; use clean parallel/isometric projection for technical diagrams.

## 3. Lighting, Shadows & Relative Luminosity
- **Single motivating light source**: Lock highlights and shadows across the entire interface to one consistent direction (typically top or top-left). Conflicting light angles break spatial coherence.
- **Soft-edge elevation shadows**: Real elevation shadows read as transparent lighting only when edges are **softly blurred**. Hard `0px`-blur offset shadows read as flat graphic patches (valid only in intentional Neo-Brutalist/Contemporary print styles).
- **Tinted, grounded shadows**: Replace muddy `rgba(0,0,0,x)` shadows with low-opacity **tinted shadows** sharing `--neutral-h` (warm umber on ivory paper; deep indigo-slate in dark tech). Pair a tight **contact shadow** with a wide **ambient shadow** so lifted elements feel anchored rather than detached.
- **Relative dark-mode glow & tactile matte surfaces**: In Dark Mode, luminosity comes from exceeding the dark field's local brightness scale—no blinding neon needed. Keep glowing indicators **texture-free** with restrained local ambient bounce; apply ultra-fine static grain (`2%–4%`) only to matte paper/tactile cards to anchor them as opaque physical surfaces.
- **Perceptual edge separation**: Where two close-lightness layers overlap without borders, a whisper-subtle edge shadow or `1px` specular top rim cleanly separates depth.

## 4. Perceptual Motion Physics
- **Stable reference frame**: Keep large enclosing shells (canvas, nav, sidebar) stationary while small enclosed elements move. Use `position: sticky` purposefully to anchor reference landmarks inside scrolling content.
- **Scale-proportional duration**: Perceived speed halves when object and container double in size. Tier durations by scale: micro controls `120–160ms`, medium popovers/tabs `200–260ms`, large modals/drawers `300–420ms` (stay under `500ms` to prevent sluggish drag).
- **Asymmetric easing semantics**: Deceleration reads as natural environmental damping (`ease-out` for entrances and releases); sudden acceleration reads as self-propelled departure (`ease-in` for exits only). Translate narrow elements along their primary elongation axis.
- **Zero-latency causality & identity**: Deliver visible state feedback immediately (`< 100ms`) on click/drag so cause and effect stay tightly coupled. Match direct manipulation energy 1:1. Morph only the *same* semantic entity across views (never cross-morph unrelated co-located elements). Match organic elastic ease (Organic/Consumer) vs. crisp zero-overshoot precision (Swiss/Editorial/Tech/Product UI) to the Expressive Theme, reveal overlays with subtle upward expansion (`translateY(6px) scale(0.97)` → rest), and always honor `prefers-reduced-motion`.
