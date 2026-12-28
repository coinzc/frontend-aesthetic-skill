# Design DNA Profile: IBM Carbon (Rational 2x Grid & Dual-Mode Precision)

**Source**: IBM Carbon Design System (`carbondesignsystem.com`).
**Best Fit**: Cloud/AI infrastructure, developer platforms, institutional analytics, financial/industrial consoles, Swiss & Modernist editorial-technical hybrids.
**Avoid In**: Warm botanical/organic hospitality, playful consumer apps, soft rounded social products.

## Core Design DNA
1. **Productive vs. Expressive Dual-Mode Architecture**: Explicitly bifurcate typography, iconography, imagery, and motion into two non-leaking tracks:
   - **Productive** (apps, tables, filters, sidebars): compact `14px–16px` scale, `body-compact: 1.375`, monochrome line pictograms, crisp `70–110ms` motion (`cubic-bezier(0.2, 0, 0.38, 0.9)`);
   - **Expressive** (landing hero, brand statements): monumental fluid display (even pairing `IBM Plex Serif` extra-light `200` at huge scale over deep architectural cobalt/charcoal against sharp `IBM Plex Sans` utility chrome!), layered translucent pictograms, deliberate `cubic-bezier(0.4, 0.14, 0.3, 1)` curves.
2. **2x Grid & 8px Mini-Unit Discipline**: Build layouts on `8px` multiples synchronizing fluid column division (editorial/dashboards) and fixed multiplication (rails/controls, `48px` header/icon targets, `32px` sidebar rows). Lock photography flush to grid edges with **zero** border-radius (`0px` across cards, inputs, tabs, and buttons).
3. **Alternating Light / Stepping Dark Layering Model (Zero Shadow Bloat)**: Eliminate ornamental shadows by alternating full-span architectural planes in Light Mode (`White #fff ↔ Gray 10 #f4f4f4`) and stepping monotonically lighter in Dark Mode (`Gray 100 #161616 → Gray 90 → Gray 80 → Gray 70`).
4. **Knife-Edge Active Anchors & Dual-Ring Inset Focus**: Mark active sidebar items with a crisp `3px` vertical brand anchor bar (`#0f62fe`) + flat neutral highlight, and active tabs with a flush `2px` bottom rule. Enforce dual-ring inset keyboard focus (`2px` outer brand stroke + `1px` inner white gap) guaranteed visible on every surface.
5. **Super-Family Typographic Cohesion & Dual Line-Heights**: Unify display, interface, and code under one matching geometric-humanist super-family (Sans + Serif + Mono) with distinct `body-compact` (cards/tables) and `body-long` (reading columns capped at `~62ch` beside a quiet right-hand hairline TOC).
6. **Capped Stagger Choreography**: When animating sequential table rows or card lists, stagger by `~20ms` per item while capping the **entire sequence window at `≤ 500ms`**.

## Compatible Micro-Genes
- Pairs cleanly with **Atlassian** `Subtle/Bold` tag tokens or **Ant Design** Seed→Map token derivation.
- **Table Restraint Guardrail**: Keep static non-interactive category columns in muted neutral ink (never tint every row label with the primary focus accent), and size multi-column ledgers with explicit column track budgets so units (`kHz`, `ms`) and single CJK characters never orphan-wrap.
- **Never combine with**: M3 `24–48px` pills/spring bounce, Apple Liquid Glass over content tables, or warm rounded organic curves.
