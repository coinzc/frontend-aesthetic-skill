# Design DNA Selection, Cross-System Laws & Composition Engine

Synthesized from live architectural audits of six benchmark design systems (**Apple HIG**, **Google Material Design 3**, **Microsoft Fluent 2**, **IBM Carbon**, **Atlassian Design System**, and **Ant Design**).

**Core Mandate**: Never copy a website's surface appearance and never stitch all six systems together. Select **1 Primary Design DNA** (+ at most **1 compatible secondary micro-gene**), filter out conflicting traits, and recompose them into one unified visual language aligned with your chosen Style Slice.

---

## 1. Ten Universal Cross-System Laws (Transferable Across Projects)

| # | Law | Operational Rule | Source Provenance |
| :--- | :--- | :--- | :--- |
| **1** | **Control vs. Content Material Separation** | Reserve frosted translucency (`backdrop-filter`) strictly for floating navigation/control layers and transient popovers (**Liquid Glass / Acrylic**). Keep scrolling content cards opaque (**Solid**), persistent shells calm (**Mica** / neutral matte), and modal backdrops dimmed (**Smoke**). | Apple HIG, Fluent 2 |
| **2** | **Concentric Curvature & Single Radius Family** | Commit to **one** radius family per site (`0px` industrial / `4–8px` pragmatic engineering / `14–18px` concentric refined / `20–28px` expressive bento) and enforce concentric nesting: `R_inner = max(0px, R_outer - padding)`. | Apple HIG, Fluent 2, IBM Carbon, Material 3 |
| **3** | **One Committed Elevation Regime** | Choose **one** primary depth mechanism per interface and never mix them: (a) *Alternating flat planes* (Light `White ↔ Subtle`, Dark stepping lighter), (b) *5-tier tonal surface containers* (borderless subtle value steps), or (c) *4-plane semantic surfaces* (`Sunken / Default / Raised / Overlay`) with Key+Ambient dual shadows strictly on `Raised`/`Overlay` (luminosity-compensated on dark/colored grounds). | IBM Carbon, Material 3, Atlassian, Fluent 2, Ant Design |
| **4** | **Subtle vs. Bold Emphasis + State Layers** | Pair every semantic role with both a quiet `subtle` fill (tags, banners, active nav rows) and a decisive `bold` fill (primary CTA, critical alert). Derive hover/focus/press overlays uniformly from foreground ink via `color-mix(in oklch, currentColor 8%/10%/16%, transparent)`. | Atlassian, Material 3, Ant Design |
| **5** | **Productive vs. Expressive Mode Split** | Inside hybrid products (marketing + app/docs), explicitly separate **Expressive Mode** (fluid monumental display, optical Display cut, generous rhythm, `240–360ms`) from **Productive Mode** (compact `14px` scale, `body-compact: 1.375`, `70–150ms` zero-overshoot snap). | IBM Carbon, Atlassian, Apple HIG |
| **6** | **Seed → Map → Alias Token Derivation** | Define minimal root **Seed** tokens (brand hue, neutral hue, base size, radius, density multiplier) and derive **Map** ramps + **Alias** semantic roles systematically. For dense CJK+Latin tools, anchor on `14px / 22px` (`1.57x`) + `tabular-nums`; for narrative reading, use `16–17px / 25–27px`. | Ant Design, IBM Carbon, Fluent 2 |
| **7** | **Spatial vs. Effect Motion Split & Micro-Slides** | Allow bounded spring bounce **only** on Spatial geometry in expressive/consumer themes; keep **all** opacity/color Effects critically damped (zero overshoot). Use restrained `2px–6px` micro-slides or `95%→100%` reveals for inline messages/popovers; cap list staggers at `~20ms/row` within `≤ 500ms`. | Material 3, Atlassian, IBM Carbon, Apple HIG |
| **8** | **Inverted Light-on-Dark Fill Ink & Inset Focus** | When dark-mode primary accents lighten for legibility (e.g., pastel lavender/cyan/amber), pair them with **dark high-contrast ink** (`L ≈ 0.16–0.22`), never white text. Enforce dual-ring inset `:focus-visible` across all grounds and place direct visible pause controls on looping hero motion. | Material 3, IBM Carbon, Apple HIG |
| **9** | **Zero-Sticker Media, Dual-Tone Illustration & Live UI Proof** | Keep preview card artwork 100% free of floating sticker text (place titles below frame). Split illustrations into *Neutral* (routine empty states) vs. *Colorful* (onboarding/milestones). For software/SaaS sites, showcase **live tactile UI component artifacts** instead of generic decorative 3D/SVG art. | Apple HIG, Atlassian, Ant Design, IBM Carbon |
| **10** | **80/20 Calm + One Signature Expressive Moment** | Let 80%–90% of the interface rest in disciplined clarity, focusing visual identity into **one authored Signature Moment** (e.g., an editorial ultra-light serif over deep cobalt, a single monospace accent phrase, or luminous category tiles). Signal nav selection via `Regular → Filled` icons or a crisp `2–3px` anchor bar rather than loud color boxes. | Fluent 2, Apple HIG, IBM Carbon |

---

## 2. Design DNA Selection Algorithm (Execute in Step 1)

Match project positioning, audience, and visual goal to **1 Primary DNA** (read ONLY that file from `dna/*.md`):

| Project Context & Visual Goal | Primary DNA to Load | Allowed Secondary Micro-Gene (Optional, Max 1) |
| :--- | :--- | :--- |
| Consumer hardware, flagship showcase, spatial media, editorial-grade digital product | [`dna/apple-hig.md`](../dna/apple-hig.md) | Atlassian micro-slide choreography OR Ant live UI showcase |
| Expressive consumer app, creative community, vibrant mobile-first or playful modern brand | [`dna/material-3.md`](../dna/material-3.md) | Apple concentric radius nesting OR Fluent `Regular→Filled` icons |
| Modern cross-platform SaaS, AI workspace, calm productivity tool needing subtle warmth | [`dna/fluent-2.md`](../dna/fluent-2.md) | Atlassian `Subtle/Bold` emphasis OR Apple concentric corners |
| Enterprise infrastructure, developer platform, Swiss/Modernist engineering, data-critical console | [`dna/ibm-carbon.md`](../dna/ibm-carbon.md) | Atlassian `Sunken/Raised/Overlay` surfaces OR Ant `compact` token derivation |
| Collaborative SaaS, team workflow, multi-role workspace, documentation portal | [`dna/atlassian.md`](../dna/atlassian.md) | Fluent `Acrylic/Smoke` transient layers OR Carbon `body-compact/long` split |
| CJK/bilingual enterprise back-office, high-density dashboard, complex forms, configurable theme app | [`dna/ant-design.md`](../dna/ant-design.md) | Atlassian `Subtle/Bold` states OR Carbon inset `:focus-visible` |

*Note*: Pure fine-art, heritage museum, or avant-garde editorial projects (*Luxury Editorial*, *Japanese Minimalism*, *Gallery Aesthetic*, *Contemporary Art*, *Experimental Typography*) should keep their Style Slice (`styles/*.md`) in complete command and borrow **only** universal Laws #2, #7, #8, #9, #10—never force corporate software chrome onto cultural sites.

---

## 3. Compatibility & Anti-Frankenstein Guardrails (Hard Rejections)

Before coding, verify your Style Slice + Primary DNA + optional Secondary Gene trigger **zero** forbidden collisions:
- **Radius Clash**: Never mix `0px` industrial grids (IBM Carbon) with `24–48px` pill/morphing containers (Material 3).
- **Elevation Mashup**: Never combine Carbon alternating flat grey/white boxes + M3 tinted pastel bento tiles + Fluent heavy drop shadows on the same screen.
- **Material Leak**: Never apply Apple Liquid Glass / Fluent Acrylic blur inside dense Ant/Carbon tables or static content cards.
- **Motion Mood Split**: Never put M3 bouncy spatial springs onto Swiss/Carbon/Luxury/financial consoles, or Carbon `70ms` rigid snaps onto warm Organic/Expressive consumer sites.
- **Scale Bleed**: Never apply Ant/Atlassian `14px` dense enterprise body text to a Luxury Editorial showcase, or `18px / 1.75` editorial prose spacing to a 10-column operational table.
