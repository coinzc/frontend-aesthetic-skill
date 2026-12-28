# Implementation: Typography Tokens & Micro-Typography

Package `font-size`, `line-height`, `letter-spacing`, and `font-weight` into atomic semantic classes so large headlines never inherit loose body leading.

## 1. Global Optical Foundation
```css
html {
  font-synthesis: none;          /* Block fake browser bold/italic */
  font-kerning: normal;
  font-optical-sizing: auto;
  text-rendering: optimizeLegibility;
}

[data-theme="dark"] body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

## 2. Scale-Coupled Semantic Classes (3–4 Tiers)
```css
:root {
  --type-display: clamp(2.5rem, 5.5vw, 4.75rem);
  --type-section: clamp(1.5rem, 2.4vw, 2.125rem);
  --type-body:    1rem;       /* 16px baseline; use 1.0625rem–1.125rem for low x-height serifs */
  --type-meta:    0.75rem;    /* 12px */
}

/* Tier 1: Display — tight sculptural cohesion */
.t-display {
  font-family: var(--font-display);
  font-size: var(--type-display);
  line-height: 1.02;
  letter-spacing: -0.03em;    /* Use -0.015em for CJK display */
  text-wrap: balance;
}

/* Tier 2: Section Heading */
.t-section {
  font-family: var(--font-display);
  font-size: var(--type-section);
  line-height: 1.18;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

/* Tier 3A: Long-Form Body Prose (body-long: editorial & reading columns) */
.t-body {
  font-family: var(--font-body);
  font-size: var(--type-body);
  line-height: 1.60;          /* CJK: 1.75–1.82 */
  letter-spacing: 0;          /* Never positive tracking on lowercase */
  max-width: 62ch;            /* CJK: 36em */
  text-align: start;
  text-wrap: pretty;
}
.t-body + .t-body {
  margin-block-start: 0.75em; /* < 1 full line height keeps paragraph cohesion */
}

/* Tier 3B: Productive Compact Body (IBM Carbon / Ant Design dense cards, tables & bilingual UI) */
.t-body-compact {
  font-family: var(--font-body);
  font-size: 0.875rem;        /* 14px bilingual enterprise baseline */
  line-height: 1.57;          /* 22px (Ant Design CJK/Latin); tighten to 1.375 for single-line Latin cells (Carbon) */
  letter-spacing: 0;
}

/* Calibrated KPI / Metric Figures (Atlassian variable weight ~650 + tabular alignment) */
.t-metric {
  font-family: var(--font-body);
  font-weight: 650;           /* Falls back cleanly to 600/700 on static fonts */
  font-variant-numeric: lining-nums tabular-nums;
  letter-spacing: -0.02em;
}

/* Non-size C-level subhead (weight + ink + top breath) */
.t-subhead {
  font-family: var(--font-body);
  font-size: var(--type-body);
  font-weight: 600;           /* 2-step jump over 400 body */
  line-height: 1.4;
  color: var(--ink-heading);
  margin-block-start: 1.5rem;
  margin-block-end: 0.375rem;
}

/* Tier 4: Tracked Uppercase Eyebrow (<= 4 words) */
.t-eyebrow {
  font-family: var(--font-body);
  font-size: var(--type-meta);
  font-weight: 500;
  line-height: 1.4;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}
```

## 3. Micro-Typography & Cross-Platform Fallbacks
```css
/* Data, KPIs, prices, indices, tables */
table, .t-tabular, .kpi, .price, .index-num {
  font-variant-numeric: lining-nums tabular-nums;
}

/* Literary/editorial prose only when font includes true oldstyle figures & ligatures */
.t-editorial-prose {
  font-variant-numeric: oldstyle-nums proportional-nums;
  font-variant-ligatures: common-ligatures contextual;
}

/* Large editorial pull-quotes (with Chromium fallback when native hanging-punctuation is absent) */
.t-pullquote {
  hanging-punctuation: first allow-end;
  text-indent: -0.38em;
  text-wrap: balance;
}
@supports (hanging-punctuation: first) {
  .t-pullquote { text-indent: 0; }
}

/* Cross-platform anatomical fallback stacks (prevent Windows NSimSun mono / SimSun bitmap fallback) */
:root {
  --fallback-didone:    "Bodoni MT", "Didot", "Baskerville Old Face", "Baskerville", Georgia, serif;
  --fallback-swiss:     "Neue Haas Grotesk", "Helvetica Neue", Helvetica, "Segoe UI Variable Text", Arial, sans-serif;
  --fallback-tech:      "Bahnschrift", "Segoe UI Variable Display", "Segoe UI", system-ui, sans-serif;
  --fallback-mono:      "Cascadia Mono", "Consolas", "SFMono-Regular", Menlo, monospace;
  --fallback-cjk-serif: "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", Georgia, serif;
  --fallback-cjk-sans:  "Noto Sans SC", "PingFang SC", "Segoe UI Variable Text", "Microsoft YaHei", "DengXian", sans-serif;
}

/* CJK anti-orphan protection for editorial leads & pull-quotes */
.t-cjk-lead, .t-cjk-quote {
  max-width: 28em;
  line-height: 1.72;
  text-wrap: pretty;
  font-style: normal; /* Never apply synthetic italic to CJK */
}

/* Inline code optical x-height match & ligature safety */
code, pre {
  font-family: var(--font-mono);
  font-variant-ligatures: none;
  font-variant-numeric: lining-nums tabular-nums;
}
p code, li code {
  font-size: 0.875em;
}
```
