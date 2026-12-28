# Design DNA Profile: Apple HIG (Spatial Clarity & Concentric Restraint)

**Source**: Apple Human Interface Guidelines (`developer.apple.com/design/human-interface-guidelines/`).
**Best Fit**: Flagship consumer products, hardware/audio/imaging showcases, spatial software, calm content-first web apps.
**Avoid In**: Sharp Swiss-industrial consoles, ultra-dense financial tables, raw brutalist/avant-garde posters.

## Core Design DNA
1. **Deference & Borderless Spatial Architecture**: Let content own 100% of visual gravity. Eliminate boxed sidebar fills and vertical chrome dividers where alignment + whitespace cleanly separate navigation from content (e.g., quiet left tree floating directly on the unified canvas; sticky dual header separated only by a `1px` low-opacity rule and thin active underline).
2. **Control Layer vs. Content Layer (Liquid Glass & Vibrancy)**: Reserve translucent glass (`backdrop-filter: blur(18px) saturate(1.6)`) strictly for floating navigation bars, toolbars, and transient sheets—never inside scrolling content cards. Pull subtle background contrast via four-tier foreground ink opacity (`primary / secondary / tertiary / quaternary`) so text stays crisp over dynamic surfaces.
3. **Concentric Curvature System**: Maintain one harmonious, generous continuous-feeling radius family (e.g., `18px` cards, `9999px` compact utility pills/search inputs) and enforce `R_inner = max(0px, R_outer - padding)` on every nested container so corners share a single optical center.
4. **Optical Display vs. Text Bifurcation**: Separate tight sculptural display typography (`48px / 52px`, `weight: 700`, slight negative tracking) from calm, generous reading text (`17px / 25px`, `weight: 400`, calibrated optical tracking) with decisive 4-tier hierarchy and zero awkward middle sizes.
5. **Chromatic Containment & Zero-Sticker Media**: Keep 95%+ of the shell strictly neutral (`#fff` + `#1d1d1f` light; pure `#000` OLED or deep `#161617` + `#1d1d1f` elevated dark) and lock the single system accent strictly to clickable links and primary actions. Confine expressive color to self-contained visual tiles or product photography with **zero overlay text**—place titles cleanly below the frame.
6. **Fluid Calm Motion**: Use unhurried damped transitions (`280–340ms`, `cubic-bezier(0.4, 0, 0.6, 1)`) and physical springs for spatial sheets without ever blocking user input.

## Compatible Micro-Genes
- Pairs cleanly with **Atlassian** micro-slide form feedback (`2–4px`) or **Fluent 2** `Regular → Filled` active icon transitions.
- **Never combine with**: Carbon `0px` knife-edge buttons, Ant dense multi-border tables, or M3 loud saturated bento cards.
