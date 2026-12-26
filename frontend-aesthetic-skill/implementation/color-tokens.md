# Implementation: Color Tokens (`oklch` Architecture)

Author color systems directly in `oklch(L C H)` so perceptual lightness (`L`), chroma (`C`), and hue (`H`) stay decoupled and auditable.

## 1. Unified Neutral Scale (Pre-Tinted + 2–4 Discrete Lightness Planes)
Bind all neutrals to one `--neutral-h` and low chroma (`0.004–0.014`) matched to the style temperature (warm paper `h: 75–85`, cool instrument/product `h: 248–265`, strict gallery `C: 0`).

```css
/* Light Theme Example (Warm Paper Editorial — retains headroom above & below) */
:root {
  --neutral-h: 82;
  /* 3 discrete background/surface planes */
  --surface-canvas:  oklch(0.968 0.009 var(--neutral-h)); /* Dominant ground */
  --surface-subtle:  oklch(0.932 0.011 var(--neutral-h)); /* Soft boundary ΔL = 0.036 */
  --surface-raised:  oklch(0.990 0.004 var(--neutral-h)); /* Upward headroom */

  /* Hairlines: low opacity prevents dense-grid darkening */
  --line-subtle:     oklch(0.20 0.010 var(--neutral-h) / 0.10);
  --line-strong:     oklch(0.20 0.010 var(--neutral-h) / 0.24);

  /* Ink hierarchy: clear lightness separation + middle-grey retention */
  --ink-heading:     oklch(0.16 0.010 var(--neutral-h));
  --ink-body:        oklch(0.26 0.010 var(--neutral-h));
  --ink-muted:       oklch(0.48 0.012 var(--neutral-h));  /* ΔL >= 0.45 from canvas */

  /* Single focus accent (1-5% area budget) */
  --accent:          oklch(0.46 0.15 24);
  --accent-on-fill:  oklch(0.97 0.008 24);                /* ΔL > 0.50, zero vibration */
}
```

## 2. Dark Theme Elevation (Logarithmic Steps + Anti-Black-Crush Headroom)
On dark grounds, **lighter surfaces advance forward**. Keep concave sunken wells at `L ≥ 0.132` (with a subtle `5%–6%` inner rim) and base canvas at `L ≥ 0.160` so 2.2-gamma displays preserve machined depth without collapsing into flat black, and keep hairlines subtle (`8%–12%`).

```css
[data-theme="dark"] {
  --neutral-h: 252;
  --surface-sunken:  oklch(0.132 0.010 var(--neutral-h)); /* Concave wells (no gamma black crush) */
  --surface-canvas:  oklch(0.165 0.010 var(--neutral-h)); /* Base ground */
  --surface-raised:  oklch(0.214 0.012 var(--neutral-h)); /* Raised panels (+0.049) */
  --surface-overlay: oklch(0.266 0.014 var(--neutral-h)); /* Transient overlays (+0.052) */

  --line-subtle:     oklch(0.92 0.010 var(--neutral-h) / 0.09);
  --line-strong:     oklch(0.92 0.010 var(--neutral-h) / 0.18);

  /* Halation-calibrated ink (never blinding #FFFFFF) */
  --ink-heading:     oklch(0.935 0.007 var(--neutral-h));
  --ink-body:        oklch(0.865 0.008 var(--neutral-h));
  --ink-muted:       oklch(0.640 0.012 var(--neutral-h));

  /* Dark-mode red lift */
  --status-danger:   oklch(0.70 0.18 24);
}
```

## 3. Surface-Contextual Tokens, Hue-Shifted States & Scrims
Never darken buttons with `rgba(0,0,0,0.2)` overlays. Use hue-shifted `oklch()` states and surface-scoped variables:

```css
/* Warm yellow/amber safety: dark ink rotates toward amber-bronze (h=62), never muddy olive (h=95) */
--amber-fill:   oklch(0.86 0.15 88);
--amber-ink:    oklch(0.36 0.09 62);

/* Cross-hue gradient: always specify perceptual space to prevent sRGB grey dead zone */
.luminous-accent-bar {
  background: linear-gradient(in oklch shorter hue 90deg, oklch(0.72 0.15 215), oklch(0.66 0.16 260));
}

/* Film-color scrim over photography: uniform downward lightness transposition */
.photo-scrim {
  background: linear-gradient(
    to top,
    oklch(0.14 0.012 var(--neutral-h) / 0.74) 0%,
    oklch(0.14 0.012 var(--neutral-h) / 0.24) 48%,
    transparent 100%
  );
}
```
