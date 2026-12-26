#!/usr/bin/env node
/**
 * Frontend Aesthetic Skill — Zero-Dependency Visual & P0 DOM Audit Script
 * Requires Node 22+ (native fetch & WebSocket) and local Chromium / Microsoft Edge.
 *
 * Usage:
 *   node scripts/visual_audit.mjs <url-or-local-html> [--out <dir>] [--no-mobile] [--wait <ms>]
 *
 * Outputs inside <dir>:
 *   - desktop_top.png       (1440x900)
 *   - desktop_top_gray.png  (Lossless Rec.709 grayscale skeleton)
 *   - desktop_top_blur.png  (8px Gaussian blur luminance gravity map)
 *   - desktop_mid.png       (1440x900 scrolled +1 viewport, if tall enough)
 *   - mobile_top.png        (390x844, unless --no-mobile)
 *   - audit-report.json     (Deterministic P0 blockers & P1 warnings)
 *
 * Exit code: 0 if P0 blockers === 0, 1 if any P0 blocker failed.
 */

import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import os from "node:os";
import { spawn } from "node:child_process";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".htm": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".ico": "image/x-icon",
};

function parseArgs(argv) {
  const args = { target: null, outDir: null, mobile: true, waitMs: 400 };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--out" && argv[i + 1]) {
      args.outDir = argv[++i];
    } else if (a === "--no-mobile") {
      args.mobile = false;
    } else if (a === "--wait" && argv[i + 1]) {
      args.waitMs = Number(argv[++i]) || 400;
    } else if (a === "--help" || a === "-h") {
      console.log(
        "Usage: node visual_audit.mjs <url-or-local-html> [--out <dir>] [--no-mobile] [--wait <ms>]"
      );
      process.exit(0);
    } else if (!args.target) {
      args.target = a;
    }
  }
  if (!args.target) {
    console.error("Error: missing <url-or-local-html> argument.");
    process.exit(2);
  }
  args.outDir = path.resolve(args.outDir || path.join(process.cwd(), "visual-audit-out"));
  return args;
}

function findBrowser() {
  const envPath = process.env.CHROME_PATH || process.env.EDGE_PATH;
  if (envPath && fs.existsSync(envPath)) return envPath;

  const candidates =
    process.platform === "win32"
      ? [
          "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
          "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
          "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
          "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
        ]
      : process.platform === "darwin"
      ? [
          "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
          "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
          "/Applications/Chromium.app/Contents/MacOS/Chromium",
        ]
      : [
          "/usr/bin/google-chrome",
          "/usr/bin/chromium",
          "/usr/bin/chromium-browser",
          "/usr/bin/microsoft-edge",
        ];

  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error(
    "No Chromium/Chrome/Edge executable found. Set CHROME_PATH environment variable."
  );
}

function startStaticServer(htmlPath) {
  const absFile = path.resolve(htmlPath);
  if (!fs.existsSync(absFile)) {
    throw new Error(`Local HTML file not found: ${absFile}`);
  }
  const rootDir = path.dirname(absFile);
  const fileName = path.basename(absFile);

  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
      const safeRel = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
      const targetPath = path.join(rootDir, safeRel === "/" || safeRel === "\\" ? fileName : safeRel);

      if (!targetPath.startsWith(rootDir) || !fs.existsSync(targetPath) || fs.statSync(targetPath).isDirectory()) {
        res.writeHead(404);
        res.end("Not Found");
        return;
      }
      const ext = path.extname(targetPath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(targetPath).pipe(res);
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({
        server,
        url: `http://127.0.0.1:${port}/${encodeURIComponent(fileName)}`,
      });
    });
  });
}

function launchBrowser(browserPath, userDataDir) {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      browserPath,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--disable-extensions",
        "--hide-scrollbars",
        "--remote-debugging-port=0",
        `--user-data-dir=${userDataDir}`,
        "about:blank",
      ],
      { stdio: ["ignore", "pipe", "pipe"] }
    );

    let stderrBuf = "";
    const timer = setTimeout(() => {
      proc.kill("SIGKILL");
      reject(new Error(`Timed out waiting for DevTools WebSocket.\n${stderrBuf}`));
    }, 15000);

    proc.stderr.on("data", (chunk) => {
      stderrBuf += chunk.toString("utf8");
      const m = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve({ proc, wsUrl: m[1] });
      }
    });
    proc.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    proc.on("exit", (code) => {
      if (!stderrBuf.includes("DevTools listening on")) {
        clearTimeout(timer);
        reject(new Error(`Browser exited early (${code}).\n${stderrBuf}`));
      }
    });
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.events = new Map();
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(typeof ev.data === "string" ? ev.data : ev.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`${msg.error.message} (${msg.error.code})`));
        else resolve(msg.result);
      } else if (msg.method) {
        const key = `${msg.sessionId || ""}:${msg.method}`;
        const list = this.events.get(key) || [];
        for (const fn of list) fn(msg.params);
      }
    });
  }
  send(method, params = {}, sessionId = undefined) {
    const id = this.nextId++;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    this.ws.send(JSON.stringify(payload));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
    });
  }
  waitForEvent(method, sessionId = "", timeoutMs = 15000) {
    const key = `${sessionId}:${method}`;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Timeout waiting for ${method}`)), timeoutMs);
      const list = this.events.get(key) || [];
      const handler = (params) => {
        clearTimeout(timer);
        this.events.set(key, (this.events.get(key) || []).filter((f) => f !== handler));
        resolve(params);
      };
      list.push(handler);
      this.events.set(key, list);
    });
  }
  close() {
    if (this.ws) this.ws.close();
  }
}

const DOM_AUDIT_EXPR = `(() => {
  const cv = document.createElement('canvas');
  cv.width = 1; cv.height = 1;
  const ctx = cv.getContext('2d', { willReadFrequently: true });

  function parseColor(str) {
    if (!str || str === 'transparent' || str === 'rgba(0, 0, 0, 0)') return [0, 0, 0, 0];
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000000';
    ctx.fillStyle = str;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  }

  function composite(fg, bg) {
    const a = fg[3];
    if (a >= 0.999) return [fg[0], fg[1], fg[2], 1];
    const outA = a + bg[3] * (1 - a);
    if (outA < 0.001) return [255, 255, 255, 1];
    return [
      Math.round((fg[0] * a + bg[0] * bg[3] * (1 - a)) / outA),
      Math.round((fg[1] * a + bg[1] * bg[3] * (1 - a)) / outA),
      Math.round((fg[2] * a + bg[2] * bg[3] * (1 - a)) / outA),
      outA
    ];
  }

  function effectiveBg(el) {
    const layers = [];
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const bg = parseColor(getComputedStyle(cur).backgroundColor);
      if (bg[3] > 0.01) layers.push(bg);
      if (bg[3] >= 0.999) break;
      cur = cur.parentElement;
    }
    let acc = [255, 255, 255, 1];
    for (let i = layers.length - 1; i >= 0; i--) {
      acc = composite(layers[i], acc);
    }
    return acc;
  }

  function relLum(rgb) {
    const c = rgb.slice(0, 3).map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }

  function contrastRatio(c1, c2) {
    const l1 = relLum(c1), l2 = relLum(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function isVisible(el) {
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) < 0.05) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  }

  function labelFor(el) {
    const tag = el.tagName.toLowerCase();
    const cls = typeof el.className === 'string' && el.className.trim()
      ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.')
      : '';
    const txt = (el.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 36);
    return tag + cls + (txt ? ' "' + txt + '"' : '');
  }

  const vw = window.innerWidth;
  const scrollW = document.documentElement.scrollWidth;
  const overflowPx = Math.max(0, Math.round(scrollW - vw));
  const overflowOffenders = [];
  if (overflowPx > 1) {
    for (const el of document.querySelectorAll('body *')) {
      if (!isVisible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.right > vw + 2) {
        overflowOffenders.push({ element: labelFor(el), right: Math.round(r.right), viewport: vw });
        if (overflowOffenders.length >= 8) break;
      }
    }
  }

  // Contrast check across text-bearing controls, headings, links, paragraphs
  const contrastFailures = [];
  const candidates = document.querySelectorAll('a, button, h1, h2, h3, h4, p, li, th, td, label, span');
  for (const el of candidates) {
    if (!isVisible(el)) continue;
    // Skip elements whose text only lives inside child elements with their own colors
    const ownText = Array.from(el.childNodes)
      .filter((n) => n.nodeType === 3)
      .map((n) => n.textContent.trim())
      .join('');
    if (!ownText) continue;
    // Skip elements visually positioned over an <img> or <picture> background (scrim-based text checked visually)
    const st = getComputedStyle(el);
    if (st.backgroundImage && st.backgroundImage !== 'none' && el.tagName !== 'A' && el.tagName !== 'BUTTON') continue;
    if (el.closest('[data-photo-overlay], .photo-overlay, .hero-photo-overlay')) continue;
    // Also skip if an <img> occupies the exact same bounding box underneath
    let overImg = false;
    const er = el.getBoundingClientRect();
    for (const img of document.querySelectorAll('img')) {
      if (!isVisible(img)) continue;
      const ir = img.getBoundingClientRect();
      if (er.left >= ir.left - 2 && er.right <= ir.right + 2 && er.top >= ir.top - 2 && er.bottom <= ir.bottom + 2) {
        overImg = true;
        break;
      }
    }
    if (overImg) continue;
    // Skip outlined graphic-transparency text (transparent fill + text-stroke)
    const fg = parseColor(st.color);
    if (fg[3] < 0.1) continue;
    // Skip disabled controls (WCAG exempts inactive UI components)
    if (el.matches(':disabled, [aria-disabled="true"]')) continue;

    const bg = effectiveBg(el);
    const effectiveFg = composite(fg, bg);
    const ratio = contrastRatio(effectiveFg, bg);
    const fontSize = parseFloat(st.fontSize) || 16;
    const weight = parseInt(st.fontWeight, 10) || 400;
    const isLarge = fontSize >= 24 || (fontSize >= 18.66 && weight >= 700);
    const threshold = isLarge ? 3.0 : 4.5;
    if (ratio < threshold) {
      const inNavBtn = Boolean(el.closest('nav, header') && (el.matches('button, [class*="btn"], [class*="cta"]')));
      contrastFailures.push({
        element: labelFor(el),
        ratio: Number(ratio.toFixed(2)),
        required: threshold,
        fontSize: Math.round(fontSize),
        inNavCta: inNavBtn
      });
      if (contrastFailures.length >= 12) break;
    }
  }

  // Broken images (visible only — ignores closed modal placeholders)
  const brokenImages = [];
  for (const img of document.querySelectorAll('img')) {
    if (!isVisible(img)) continue;
    if (img.complete && img.naturalWidth === 0) {
      brokenImages.push({ src: img.getAttribute('src') || '(empty)', alt: img.alt || '' });
    }
  }

  // Font fallback / NSimSun pollution check
  const fontIssues = [];
  const safeMonoTokens = ['cascadia', 'consolas', 'jetbrains', 'ibm plex mono', 'sfmono', 'menlo', 'fira', 'ui-monospace', 'source code', 'monaco'];
  for (const el of document.querySelectorAll('body, h1, code, pre, nav, th')) {
    if (!isVisible(el)) continue;
    const ff = getComputedStyle(el).fontFamily.toLowerCase();
    if (ff.includes('nsimsun') || (ff.includes('simsun') && !ff.includes('stsong') && !ff.includes('noto serif'))) {
      fontIssues.push({ element: labelFor(el), fontFamily: ff, reason: 'NSimSun/SimSun fallback detected' });
    } else if (ff.trim() === 'monospace') {
      fontIssues.push({ element: labelFor(el), fontFamily: ff, reason: 'Bare monospace without safe Windows stack' });
    } else if (el.matches('code, pre') && !safeMonoTokens.some((t) => ff.includes(t))) {
      fontIssues.push({ element: labelFor(el), fontFamily: ff, reason: 'Code/pre missing safe mono fallback' });
    }
    if (fontIssues.length >= 6) break;
  }

  // Stylesheet checks: prefers-reduced-motion & :focus-visible
  let hasReducedMotion = false;
  let hasFocusVisible = false;
  for (const sheet of document.styleSheets) {
    let rules;
    try { rules = sheet.cssRules; } catch { continue; }
    if (!rules) continue;
    for (const rule of rules) {
      const txt = rule.cssText || '';
      if (txt.includes('prefers-reduced-motion')) hasReducedMotion = true;
      if (txt.includes(':focus-visible')) hasFocusVisible = true;
    }
  }

  // Long prose line-width warning (> ~85ch heuristic for long Latin paragraphs)
  const wideProse = [];
  for (const p of document.querySelectorAll('p')) {
    if (!isVisible(p)) continue;
    const text = (p.innerText || '').trim();
    if (text.length < 160) continue;
    const r = p.getBoundingClientRect();
    const fsPx = parseFloat(getComputedStyle(p).fontSize) || 16;
    const emWidth = r.width / fsPx;
    if (emWidth > 52) {
      wideProse.push({ element: labelFor(p), approxChars: Math.round(emWidth * 1.9), widthPx: Math.round(r.width) });
      if (wideProse.length >= 4) break;
    }
  }

  // Mobile header wrap check
  const headerIssues = [];
  if (vw <= 430) {
    const hdr = document.querySelector('header, nav');
    if (hdr && isVisible(hdr)) {
      const hr = hdr.getBoundingClientRect();
      if (hr.height > 110) {
        headerIssues.push({ element: labelFor(hdr), heightPx: Math.round(hr.height), reason: 'Mobile header exceeds 110px (likely wrapping)' });
      }
      for (const ctl of hdr.querySelectorAll('a, button')) {
        if (!isVisible(ctl)) continue;
        const cr = ctl.getBoundingClientRect();
        if (cr.height > 54) {
          headerIssues.push({ element: labelFor(ctl), heightPx: Math.round(cr.height), reason: 'Header control wrapped onto multiple lines' });
        }
      }
    }
  }

  return {
    viewport: { width: vw, height: window.innerHeight, scrollHeight: document.documentElement.scrollHeight },
    overflowPx,
    overflowOffenders,
    contrastFailures,
    brokenImages,
    fontIssues,
    hasReducedMotion,
    hasFocusVisible,
    wideProse,
    headerIssues
  };
})()`;

async function generateGrayAndBlur(cdp, sessionId, base64Png) {
  const expr = `(async () => {
    const img = new Image();
    img.src = "data:image/png;base64,${base64Png}";
    await img.decode();
    const w = img.naturalWidth, h = img.naturalHeight;

    // 1. Lossless Rec.709 Grayscale
    const gCv = document.createElement('canvas');
    gCv.width = w; gCv.height = h;
    const gCtx = gCv.getContext('2d');
    gCtx.drawImage(img, 0, 0);
    const id = gCtx.getImageData(0, 0, w, h);
    const d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      const y = Math.round(0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]);
      d[i] = d[i + 1] = d[i + 2] = y;
    }
    gCtx.putImageData(id, 0, 0);
    const grayB64 = gCv.toDataURL('image/png').split(',')[1];

    // 2. Gaussian Blur (8px) Luminance Gravity Map
    const bCv = document.createElement('canvas');
    bCv.width = w; bCv.height = h;
    const bCtx = bCv.getContext('2d');
    bCtx.filter = 'blur(8px)';
    bCtx.drawImage(img, 0, 0);
    const blurB64 = bCv.toDataURL('image/png').split(',')[1];

    return { grayB64, blurB64 };
  })()`;

  const res = await cdp.send(
    "Runtime.evaluate",
    { expression: expr, awaitPromise: true, returnByValue: true },
    sessionId
  );
  return res.result.value;
}

async function main() {
  const args = parseArgs(process.argv);
  fs.mkdirSync(args.outDir, { recursive: true });

  let staticSrv = null;
  let targetUrl = args.target;
  if (!/^https?:\/\//i.test(targetUrl)) {
    staticSrv = await startStaticServer(targetUrl);
    targetUrl = staticSrv.url;
  }

  const browserPath = findBrowser();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "visual-audit-"));
  let proc = null;
  let cdp = null;

  try {
    const launched = await launchBrowser(browserPath, userDataDir);
    proc = launched.proc;
    cdp = new CDPClient(launched.wsUrl);
    await cdp.connect();

    const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
    await cdp.send("Page.enable", {}, sessionId);
    await cdp.send("Runtime.enable", {}, sessionId);

    // Desktop 1440x900
    await cdp.send(
      "Emulation.setDeviceMetricsOverride",
      { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false },
      sessionId
    );
    const loadPromise = cdp.waitForEvent("Page.loadEventFired", sessionId, 20000);
    await cdp.send("Page.navigate", { url: targetUrl }, sessionId);
    await loadPromise;
    await cdp.send(
      "Runtime.evaluate",
      {
        expression: `document.fonts.ready.then(() => new Promise(r => setTimeout(r, ${args.waitMs})))`,
        awaitPromise: true,
      },
      sessionId
    );

    const desktopShot = await cdp.send("Page.captureScreenshot", { format: "png" }, sessionId);
    fs.writeFileSync(path.join(args.outDir, "desktop_top.png"), Buffer.from(desktopShot.data, "base64"));

    const { grayB64, blurB64 } = await generateGrayAndBlur(cdp, sessionId, desktopShot.data);
    fs.writeFileSync(path.join(args.outDir, "desktop_top_gray.png"), Buffer.from(grayB64, "base64"));
    fs.writeFileSync(path.join(args.outDir, "desktop_top_blur.png"), Buffer.from(blurB64, "base64"));

    const desktopEval = await cdp.send(
      "Runtime.evaluate",
      { expression: DOM_AUDIT_EXPR, returnByValue: true },
      sessionId
    );
    const desktopAudit = desktopEval.result.value;

    // Mid-page capture if scrollable
    const capturedFiles = ["desktop_top.png", "desktop_top_gray.png", "desktop_top_blur.png"];
    if (desktopAudit.viewport.scrollHeight > 1100) {
      await cdp.send("Runtime.evaluate", { expression: "window.scrollTo(0, 860)" }, sessionId);
      await new Promise((r) => setTimeout(r, 250));
      const midShot = await cdp.send("Page.captureScreenshot", { format: "png" }, sessionId);
      fs.writeFileSync(path.join(args.outDir, "desktop_mid.png"), Buffer.from(midShot.data, "base64"));
      capturedFiles.push("desktop_mid.png");
    }

    // Mobile 390x844
    let mobileAudit = null;
    if (args.mobile) {
      await cdp.send(
        "Emulation.setDeviceMetricsOverride",
        { width: 390, height: 844, deviceScaleFactor: 2, mobile: true },
        sessionId
      );
      await cdp.send("Runtime.evaluate", { expression: "window.scrollTo(0, 0)" }, sessionId);
      await new Promise((r) => setTimeout(r, 280));
      const mobileShot = await cdp.send("Page.captureScreenshot", { format: "png" }, sessionId);
      fs.writeFileSync(path.join(args.outDir, "mobile_top.png"), Buffer.from(mobileShot.data, "base64"));
      capturedFiles.push("mobile_top.png");

      const mobileEval = await cdp.send(
        "Runtime.evaluate",
        { expression: DOM_AUDIT_EXPR, returnByValue: true },
        sessionId
      );
      mobileAudit = mobileEval.result.value;
    }

    // Collate P0 blockers & P1 warnings
    const p0Blockers = [];
    const p1Warnings = [];

    if (desktopAudit.overflowPx > 1) {
      p0Blockers.push({ gate: "P0-OVERFLOW-DESKTOP", detail: `Horizontal overflow +${desktopAudit.overflowPx}px`, offenders: desktopAudit.overflowOffenders });
    }
    if (mobileAudit && mobileAudit.overflowPx > 1) {
      p0Blockers.push({ gate: "P0-OVERFLOW-MOBILE", detail: `Mobile 390px horizontal overflow +${mobileAudit.overflowPx}px`, offenders: mobileAudit.overflowOffenders });
    }
    if (desktopAudit.contrastFailures.length > 0) {
      p0Blockers.push({ gate: "P0-WCAG-CONTRAST", detail: `${desktopAudit.contrastFailures.length} text/CTA contrast failure(s)`, items: desktopAudit.contrastFailures });
    }
    if (desktopAudit.brokenImages.length > 0) {
      p0Blockers.push({ gate: "P0-BROKEN-IMAGES", detail: `${desktopAudit.brokenImages.length} broken image(s)`, items: desktopAudit.brokenImages });
    }
    if (desktopAudit.fontIssues.length > 0) {
      p0Blockers.push({ gate: "P0-FONT-POLLUTION", detail: `${desktopAudit.fontIssues.length} unsafe font fallback(s)`, items: desktopAudit.fontIssues });
    }
    if (!desktopAudit.hasReducedMotion) {
      p0Blockers.push({ gate: "P0-REDUCED-MOTION", detail: "Missing @media (prefers-reduced-motion: reduce) rule" });
    }

    if (!desktopAudit.hasFocusVisible) {
      p1Warnings.push({ gate: "P1-FOCUS-VISIBLE", detail: "No explicit :focus-visible style detected in stylesheets" });
    }
    if (desktopAudit.wideProse.length > 0) {
      p1Warnings.push({ gate: "P1-PROSE-MEASURE", detail: `${desktopAudit.wideProse.length} wide paragraph(s) exceeding comfortable measure`, items: desktopAudit.wideProse });
    }
    if (mobileAudit && mobileAudit.headerIssues.length > 0) {
      p1Warnings.push({ gate: "P1-MOBILE-HEADER", detail: "Mobile header height/wrapping issue", items: mobileAudit.headerIssues });
    }

    const report = {
      target: args.target,
      outDir: args.outDir,
      capturedFiles,
      verdict: p0Blockers.length === 0 ? "PASS" : "FAIL",
      p0Count: p0Blockers.length,
      p1WarningCount: p1Warnings.length,
      p0Blockers,
      p1Warnings,
      desktop: desktopAudit,
      mobile: mobileAudit,
    };

    const reportPath = path.join(args.outDir, "audit-report.json");
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), "utf8");

    console.log(`\n=== VISUAL AUDIT REPORT (${report.verdict}) ===`);
    console.log(`Target   : ${args.target}`);
    console.log(`Output   : ${args.outDir}`);
    console.log(`Captures : ${capturedFiles.join(", ")}`);
    console.log(`P0 Gates : ${report.p0Count} blocker(s) | P1 Warnings: ${report.p1WarningCount}`);
    for (const b of p0Blockers) {
      console.log(`  [FAIL] ${b.gate}: ${b.detail}`);
    }
    for (const w of p1Warnings) {
      console.log(`  [WARN] ${w.gate}: ${w.detail}`);
    }
    console.log(`Full JSON: ${reportPath}\n`);

    process.exitCode = p0Blockers.length === 0 ? 0 : 1;
  } finally {
    if (cdp) cdp.close();
    if (proc) proc.kill("SIGKILL");
    if (staticSrv) staticSrv.server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => {
  console.error("Visual audit failed:", err.message || err);
  process.exit(2);
});
