# Implementation: Interactive States, Semantic Status & Tailwind v4 Bridge

Production-ready tokens for four-state semantic colors, accessible focus rings, control states (`hover / active / disabled / loading / empty / error`), and modern Tailwind v4 / React integration.

---

## 1. Four-State Semantic Status Tokens (Light + Dark OKLCH)

Each semantic status provides four paired roles (`subtle` surface, `border`, `ink`, `solid`) with WCAG AA text contrast and dark-mode red-luminance lift:

```css
:root {
  /* Info (Calibrated Slate-Blue) */
  --status-info-subtle:    oklch(0.955 0.025 245);
  --status-info-border:    oklch(0.760 0.075 245);
  --status-info-ink:       oklch(0.420 0.130 245);
  --status-info-solid:     oklch(0.500 0.155 245);

  /* Success (Mineral Emerald) */
  --status-success-subtle: oklch(0.955 0.028 155);
  --status-success-border: oklch(0.750 0.085 155);
  --status-success-ink:    oklch(0.390 0.115 155);
  --status-success-solid:  oklch(0.480 0.135 155);

  /* Warning (Hue-shifted Amber-Bronze — avoids muddy olive) */
  --status-warn-subtle:    oklch(0.962 0.036 82);
  --status-warn-border:    oklch(0.770 0.115 72);
  --status-warn-ink:       oklch(0.410 0.110 58);
  --status-warn-solid:     oklch(0.680 0.155 68);

  /* Danger (Crimson-Vermilion) */
  --status-danger-subtle:  oklch(0.958 0.026 24);
  --status-danger-border:  oklch(0.740 0.105 24);
  --status-danger-ink:     oklch(0.440 0.165 24);
  --status-danger-solid:   oklch(0.520 0.190 24);

  /* Non-text control boundary (WCAG 1.4.11 >= 3:1 against light canvas) */
  --control-border:        oklch(0.580 0.012 var(--neutral-h));
  --control-border-hover:  oklch(0.420 0.014 var(--neutral-h));
  --focus-ring:            oklch(0.520 0.165 250);
  --focus-ring-offset:     var(--surface-canvas);
}

[data-theme="dark"] {
  --status-info-subtle:    oklch(0.240 0.036 245);
  --status-info-border:    oklch(0.420 0.080 245);
  --status-info-ink:       oklch(0.800 0.100 245);
  --status-info-solid:     oklch(0.640 0.145 245);

  --status-success-subtle: oklch(0.235 0.034 155);
  --status-success-border: oklch(0.410 0.080 155);
  --status-success-ink:    oklch(0.790 0.110 155);
  --status-success-solid:  oklch(0.620 0.130 155);

  --status-warn-subtle:    oklch(0.250 0.042 66);
  --status-warn-border:    oklch(0.460 0.100 66);
  --status-warn-ink:       oklch(0.840 0.120 74);
  --status-warn-solid:     oklch(0.740 0.145 72);

  /* Dark-mode red lift prevents crimson from sinking */
  --status-danger-subtle:  oklch(0.240 0.045 24);
  --status-danger-border:  oklch(0.450 0.115 24);
  --status-danger-ink:     oklch(0.780 0.145 24);
  --status-danger-solid:   oklch(0.680 0.175 24);

  --control-border:        oklch(0.480 0.014 var(--neutral-h));
  --control-border-hover:  oklch(0.640 0.016 var(--neutral-h));
  --focus-ring:            oklch(0.740 0.145 245);
  --focus-ring-offset:     var(--surface-canvas);
}
```

---

## 2. Interactive Control State Matrix

```css
/* Keyboard focus ring: dual-ring inset halo ensures >= 3:1 contrast on any surface (IBM Carbon + WCAG) */
:where(a, button, input, select, textarea, [tabindex]):focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px var(--focus-ring-offset);
}

/* Foreground-derived State Layers (Material 3): uniform tactile feedback across any ground */
:root {
  --state-hover-alpha: 8%;
  --state-focus-alpha: 10%;
  --state-press-alpha: 12%;
  --state-drag-alpha:  16%;
}
.interactive-surface:hover:not(:disabled) {
  background-image: linear-gradient(
    color-mix(in oklch, currentColor var(--state-hover-alpha), transparent),
    color-mix(in oklch, currentColor var(--state-hover-alpha), transparent)
  );
}
.interactive-surface:active:not(:disabled) {
  background-image: linear-gradient(
    color-mix(in oklch, currentColor var(--state-press-alpha), transparent),
    color-mix(in oklch, currentColor var(--state-press-alpha), transparent)
  );
}

/* Dark-mode lightened accent guard (Material 3): pair pastel/luminous accents with dark ink, never white */
[data-theme="dark"] .btn-accent-luminous {
  background: oklch(0.74 0.14 var(--brand-h));
  color: oklch(0.18 0.06 var(--brand-h)); /* >= 7:1 contrast */
}

/* Subtle vs. Bold emphasis tokens (Atlassian): keep persistent banners/tags subtle; reserve bold for CTAs/alerts */
.tag-subtle {
  background: var(--status-info-subtle);
  color: var(--status-info-ink);
  border: 1px solid transparent;
}

/* Tactile button & input baseline (meet touch/pointer hit-target minimums; optional 2px micro-ledge per Ant Design) */
.control-btn {
  min-height: 2.125rem; /* 34px desktop; bump to 44px on coarse pointer */
  padding-inline: 0.875rem;
  box-shadow: 0 2px 0 oklch(0.18 0.02 var(--neutral-h) / 0.04);
  transition: background-color var(--dur-micro) var(--ease-effect),
              border-color var(--dur-micro) var(--ease-effect),
              transform 90ms var(--ease-spatial);
}
@media (pointer: coarse) {
  .control-btn, .control-input { min-height: 2.75rem; } /* 44px mobile touch target */
}

/* Press feedback without jitter */
.control-btn:active:not(:disabled) {
  transform: translateY(1px);
}

/* Semantic disabled state (avoid muddy container opacity < 0.5 washout) */
.control-btn:disabled,
.control-input:disabled {
  background: var(--surface-subtle);
  color: var(--ink-muted);
  border-color: var(--line-subtle);
  cursor: not-allowed;
}

/* Error field: pair border shift with explicit inline error text & icon (never color alone) */
.control-input[aria-invalid="true"] {
  border-color: var(--status-danger-solid);
  background: var(--status-danger-subtle);
}

/* Calm monochrome loading skeleton (no distracting rainbow shimmer) */
.skeleton {
  background: linear-gradient(
    90deg,
    var(--surface-subtle) 25%,
    var(--surface-raised) 50%,
    var(--surface-subtle) 75%
  );
  background-size: 200% 100%;
  animation: skeleton-sweep 1.4s ease-in-out infinite;
}
@keyframes skeleton-sweep {
  from { background-position: 200% 0; }
  to   { background-position: -200% 0; }
}
```

### Empty & Error State Rules
- **Empty State**: Center a concise 2-line explanation + 1 clear primary recovery action inside the workspace pane—never leave a blank void or oversized cartoon clipart.
- **Error State**: State what failed, preserve user input, and place a direct retry/fix action beside the field or banner. Always combine semantic hue with an icon or explicit text label.

---

## 3. Tailwind v4 `@theme` & Component Library Bridge

When working in Tailwind CSS v4 (or React / Next.js / shadcn setups), map your semantic OKLCH variables inside `@theme inline` so utility classes (`bg-canvas`, `text-ink-body`, `border-line-subtle`, `bg-status-danger-subtle`) and raw CSS share one single source of truth:

```css
@import "tailwindcss";

@theme inline {
  --color-canvas:          var(--surface-canvas);
  --color-surface-subtle:  var(--surface-subtle);
  --color-surface-raised:  var(--surface-raised);
  --color-surface-sunken:  var(--surface-sunken);

  --color-ink-heading:     var(--ink-heading);
  --color-ink-body:        var(--ink-body);
  --color-ink-muted:       var(--ink-muted);

  --color-line-subtle:     var(--line-subtle);
  --color-line-strong:     var(--line-strong);
  --color-accent:          var(--accent);
  --color-on-accent:       var(--accent-on-fill);

  --color-info-subtle:     var(--status-info-subtle);
  --color-info-ink:        var(--status-info-ink);
  --color-success-subtle:  var(--status-success-subtle);
  --color-success-ink:     var(--status-success-ink);
  --color-warn-subtle:     var(--status-warn-subtle);
  --color-warn-ink:        var(--status-warn-ink);
  --color-danger-subtle:   var(--status-danger-subtle);
  --color-danger-ink:      var(--status-danger-ink);

  --font-display:          var(--font-display);
  --font-sans:             var(--font-body);
  --font-mono:             var(--font-mono);
}
```
