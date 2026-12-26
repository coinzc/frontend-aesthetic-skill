# Visual Verification & Iteration Workflow

Execute this deterministic closed loop whenever validating a built page or auditing an existing interface.

## 1. Run Deterministic Capture & P0 Audit Script
Never evaluate visual craft from code alone. Run the bundled zero-dependency audit script against a live URL or local HTML file:

```bash
node scripts/visual_audit.mjs <url-or-html-path> --out <output-dir>
```

The script automatically:
- Launches local Chromium/Edge headless (and mounts a temporary static server when given a local `.html` path),
- Captures `desktop_top.png` (`1440×900`), `desktop_mid.png`, `mobile_top.png` (`390×844`), lossless `desktop_top_gray.png` (Rec.709 grayscale skeleton), and `desktop_top_blur.png` (`8px` luminance gravity map),
- Evaluates deterministic P0 gates (horizontal overflow on desktop & mobile, WCAG AA text/CTA contrast including `<nav>` specificity hijacks, broken images, `NSimSun/SimSun` fallback pollution, `prefers-reduced-motion`) and P1 warnings (`:focus-visible`, header mobile wrapping, excessive prose width), saving `audit-report.json`.

## 2. Inspect Screenshots & Score Against Rubric
Open the generated screenshots (`desktop_top.png`, `desktop_mid.png`, `mobile_top.png`, `desktop_top_gray.png`, `desktop_top_blur.png`) and evaluate them against [`audit-rubric.md`](audit-rubric.md) and [`references/anti-patterns.md`](../references/anti-patterns.md):
1. Address every script-flagged P0 failure and P1 warning first.
2. Write the **Top 3 Weakest Visual Points** before assigning numbers to counteract self-grading bias.
3. Score all 10 dimensions (`≥ 42 / 50`, zero dimensions `< 4`, zero P0/P1 defects) using **Observed Fact → Root Cause → Executable Fix**.

## 3. Execute Root-Cause Fixes & Re-Verify
- Apply fixes at the token or structural root in one clean pass (avoid band-aid inline overrides).
- Re-run `scripts/visual_audit.mjs`, confirm `exit 0` (`P0 = 0`), and visually inspect the refreshed screenshots to verify every defect resolved with zero regressions.
