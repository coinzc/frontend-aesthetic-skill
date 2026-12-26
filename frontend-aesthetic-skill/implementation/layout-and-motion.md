# Implementation: Layout, Shadows, Glass & Motion Tokens

Concrete CSS patterns for optical balance, overflow safety, contour decoupling, anti-amputation horizontal scrolling, single-light tinted shadows, and scale-tiered motion.

## 1. Optical Balance, Breathing Padding & Overflow Safety
```css
/* Optical vertical center: deeper bottom margin counters top-heavy visual gravity */
.stage-optical-center {
  display: grid;
  place-items: center;
  padding-block: clamp(3.5rem, 7vh, 5.5rem) clamp(4.5rem, 9.5vh, 7.25rem);
}

/* Container breathing rule: outer padding > inner gap */
.panel {
  padding: 1.75rem 1.75rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Decisive asymmetric split (never wavering 48:52) + mobile overflow safety */
.split-golden {
  display: grid;
  grid-template-columns: minmax(0, 1.618fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4.5rem);
}
.split-golden > * { min-width: 0; }

/* Optical nudge for right-pointing triangle play icons */
.icon-play { transform: translateX(0.08em); }

/* Mobile 390px header chrome guard: prevent brand/CTA 2-line collision */
.bar-brand, .btn-primary, .status-pill {
  white-space: nowrap;
  flex-shrink: 0;
}
@media (max-width: 640px) {
  .brand-sub { display: none; }
  .panel-head { flex-direction: column; align-items: flex-start; gap: 0.45rem; }
}
```

## 2. Contour Decoupling, Anti-Amputation Scroll & Glassmorphism
```css
/* Decouple sibling cards with explicit gap (no shared-border tug-of-war) */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: 1.25rem;
}

/* Horizontal scroll anti-amputation: expose ~30%-38% of next card mid-body */
.scroll-strip {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: clamp(260px, 28vw, 340px);
  gap: 1.25rem;
  overflow-x: auto;
  scroll-snap-type: x proximity;
}

/* Perceptual glass: use strictly across heterogeneous scrolling boundaries */
.surface-glass-light {
  background: oklch(0.97 0.008 var(--neutral-h) / 0.76);
  backdrop-filter: blur(14px) saturate(1.2);
  border-bottom: 1px solid oklch(0.20 0.01 var(--neutral-h) / 0.10);
}

/* Modal blurred scrim hiatus: clean 2-layer figure-ground reset */
.scrim-hiatus {
  background: oklch(0.12 0.01 var(--neutral-h) / 0.56);
  backdrop-filter: blur(6px);
}
```

## 3. Single-Light Colored Shadows, Concave Wells & Relative Glow
```css
:root {
  /* Tinted dual-layer soft shadow: Contact anchor + Ambient spread (never raw #000) */
  --shadow-card:
    0 1px 2px oklch(0.18 0.016 var(--neutral-h) / 0.08),
    0 12px 30px -6px oklch(0.18 0.016 var(--neutral-h) / 0.10);
}

/* Concave input/code well vs. convex raised panel */
.well-concave {
  background: var(--surface-sunken);
  box-shadow: inset 0 1px 2px oklch(0.08 0.01 var(--neutral-h) / 0.24);
}

/* Dark Mode single top-light rim + texture-free relative glow */
.dark-card-raised {
  background: var(--surface-raised);
  box-shadow:
    inset 0 1px 0 oklch(0.95 0.008 var(--neutral-h) / 0.08),
    0 16px 36px -8px oklch(0.06 0.015 var(--neutral-h) / 0.48);
}

.glow-dot {
  background: var(--signal-accent);
  box-shadow: 0 0 12px color-mix(in oklch, var(--signal-accent) 32%, transparent);
}
```

## 4. Scale-Coupled Motion Tokens & Overlay Reveal
```css
:root {
  /* Scale duration with component & container size */
  --dur-micro:  140ms;  /* Hover, toggle, tooltip */
  --dur-medium: 220ms;  /* Popover, tab indicator, accordion */
  --dur-large:  340ms;  /* Modal, drawer (< 500ms anti-drag cap) */

  /* Decelerating enter (damped rest), crisp accelerating exit */
  --ease-enter: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-exit:  cubic-bezier(0.4, 0, 1, 1);
  --ease-move:  cubic-bezier(0.4, 0, 0.2, 1);
}

/* Subtle upward expansion for rectangular overlays */
@keyframes panel-enter {
  from { opacity: 0; transform: translateY(6px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
