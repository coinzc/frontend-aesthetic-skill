# Frontend Aesthetic Skill

> **将色彩知觉、排版工艺、布局原型、交互状态与自动化浏览器视觉验收，封装为 100% 自包含、零外部依赖的模块化前端审美 Agent Skill。**

[![Version](https://img.shields.io/badge/version-2.0.0-111827?style=flat-square)](./CHANGELOG.md)
[![Modules](https://img.shields.io/badge/runtime_modules-27_self--contained-0f766e?style=flat-square)](./frontend-aesthetic-skill/SKILL.md)
[![Styles](https://img.shields.io/badge/isolated_styles-10-1d4ed8?style=flat-square)](./frontend-aesthetic-skill/styles/)
[![Archetypes](https://img.shields.io/badge/layout_archetypes-7-b45309?style=flat-square)](./frontend-aesthetic-skill/knowledge/layout-archetypes.md)
[![Audit Script](https://img.shields.io/badge/visual_audit-zero--dependency_CDP-7c2d12?style=flat-square)](./frontend-aesthetic-skill/scripts/visual_audit.mjs)
[![License: MIT](https://img.shields.io/badge/license-MIT-4b5563?style=flat-square)](./LICENSE)

---

## 核心特点

- **用知觉物理替代玄学形容词**：将色彩、排版、构图、空间、光影与动效规律转化为可执行参数——统一中性色相 `--neutral-h`、暗色凹面槽 `L ≥ 0.132` 防死黑坍塌、暗底红移与光晕补偿、`in oklch` 防 sRGB 渐变灰洞、尺度正比动效时长（`140 / 220 / 340ms`）与 `30%–38%` 横向滚动防截肢法则。
- **反模板 + 反骨架同质化**：拦截无语境的“蓝紫霓虹 AI 味”“无脑米白伪奢华”以及隐性的“左文右框 Split-Hero + 三列卡片”收敛；提供 **7 套结构异质页面原型**与**无图视觉资产三级降级律**。
- **高密度 Product UI 与现代栈就绪**：覆盖 10 套严格隔离的视觉风格切片，内置 Light/Dark 四态语义色板、双环 `:focus-visible`、禁用/骨架加载/空/错态规范与 **Tailwind v4 `@theme inline` 桥接模板**。
- **按任务路由的轻量化上下文**：拆分为 Profile A / B / C 三档按需加载，单次完整建页上下文较 v1.0.0 下降 **> 52%**（`~90 KB → ~42.5 KB`）。
- **零依赖确定性视觉验收**：内置 [`visual_audit.mjs`](./frontend-aesthetic-skill/scripts/visual_audit.mjs)（Node.js 22+ 原生 CDP），自动生成多视口截图、无损 Rec.709 灰度骨架图与 `8px` 模糊重心图，并确定性拦截横向溢出、WCAG AA 对比度、可见破图、Windows `NSimSun` 字体污染与 `prefers-reduced-motion` 缺失。

---

## 快速开始（Quick Start）

### 1. 安装为 Agent Skill

本仓库 [`frontend-aesthetic-skill/`](./frontend-aesthetic-skill/SKILL.md) 为 **100% 自包含**运行时包，适用于 Antigravity、Claude Code、Cursor、Codex 等支持 `SKILL.md` 规范的 AI Coding Agent：

```bash
git clone --depth=1 https://github.com/coinzc/frontend-aesthetic-skill.git
```

将 [`frontend-aesthetic-skill/`](./frontend-aesthetic-skill/) 目录复制到你的 Agent Skills 目录即可按描述自动触发（或直接在提示词中引用 `frontend-aesthetic-skill/SKILL.md`）。

### 2. 独立运行零依赖视觉验收脚本

仅需 **Node.js 22+** 与本机 **Chrome / Microsoft Edge**，无需 `npm install` 或 Playwright：

```bash
# 审计本地 HTML 文件（自动挂载临时静态服务）
node frontend-aesthetic-skill/scripts/visual_audit.mjs ./path/to/index.html --out ./audit-out

# 审计运行中的开发服务器 URL
node frontend-aesthetic-skill/scripts/visual_audit.mjs http://localhost:3000 --out ./audit-out
```

输出内容：
- `desktop_top.png`（`1440×900`）与 `desktop_mid.png`
- `desktop_top_gray.png`（无损 Rec.709 灰度骨架图）与 `desktop_top_blur.png`（`8px` 模糊重心图）
- `mobile_top.png`（`390×844` 移动端实拍）
- `audit-report.json`（确定性 P0 硬阻塞与 P1 警告报告；存在任意 P0 缺陷时退出码为 `1`）

---

## 按任务路由加载（Context Budget）

| 档位 | 适用场景 | 加载范围 | 典型体积 |
| :--- | :--- | :--- | :---: |
| **Profile A — Component / UI Polish** | 单组件、表单、表格、弹窗或局部界面调优 | 1 套 `styles/*.md` + `interactive-states.md` + 相关 Token | ~25 KB |
| **Profile B — Full Page / App Design** | 完整网页、品牌站、文化志或高密度应用界面 | `color-decision-engine` + `layout-archetypes` + 1 套风格 + Token + `audit-rubric` | ~42.5 KB |
| **Profile C — Visual Audit / Redesign** | 已有页面截图体检、根因诊断与改版 | `audit-rubric.md` + `anti-patterns.md` + `scripts/visual_audit.mjs` | ~27 KB |

---

## 仓库结构（27 个 Skill 模块）

```text
frontend-aesthetic-skill/
├── SKILL.md                         # 3 档任务路由总控与 5 步执行工作流
├── knowledge/                       # 7 份核心认知模块
│   ├── color-decision-engine.md     # 7 因子配色决策引擎与条件化反模板护栏
│   ├── layout-archetypes.md         # 7 套反收敛页面/首屏原型与节奏规则
│   ├── color-theory.md              # 色彩物理（明度分层、色偏明暗、纵深反转）
│   ├── typography.md                # 字体性格、层级配对、尺度联动与微排版
│   ├── composition.md               # 光学配重、各向异性校准与跨模态统一
│   ├── spatial-design.md            # 图底支配、轮廓解耦、单光源软影与知觉动效
│   └── photography-and-framing.md   # 摄影构图、三态透明与无图资产三级降级律
├── styles/                          # 10 套严格隔离的视觉风格切片
│   ├── luxury-editorial.md
│   ├── swiss-design.md
│   ├── premium-technology.md
│   ├── product-ui.md                # 高密度 SaaS 工作台、表格与多栏应用
│   ├── japanese-minimalism.md
│   ├── gallery-aesthetic.md
│   ├── organic-design.md
│   ├── contemporary-art.md
│   ├── modernist-design.md
│   └── experimental-typography.md
├── implementation/                  # 4 份工程 Token 与现代栈桥接规范
│   ├── color-tokens.md              # oklch() 中性色阶、暗底纵深与渐变/暗幕
│   ├── typography-tokens.md         # 尺度联动排版类与跨平台防宋体回退栈
│   ├── layout-and-motion.md         # 光学居中、防截肢横滚、玻璃、彩色阴影与动效
│   └── interactive-states.md        # 四态语义色、:focus-visible、空/错/载态与 Tailwind v4 映射
├── references/                      # 2 册精简正反案例库
│   ├── excellent-examples.md        # 高品位配色、风格隔离与构图结构解剖
│   └── anti-patterns.md             # 结构反模式与 10 项真实浏览器翻车护栏
├── evaluation/                      # 2 份合并量化评审闭环
│   ├── audit-rubric.md              # 10 维度量表、P0/P1/P2 闸门与反自评分膨胀模板
│   └── iteration-workflow.md        # 脚本自动体检 + 视觉精审迭代工作流
└── scripts/
    └── visual_audit.mjs             # 零依赖 Node 22+ 原生 CDP 截图与 P0 自动审计脚本
```

---

## 版本演进与协议

- 完整版本变更日志见 [`CHANGELOG.md`](./CHANGELOG.md)（`v0.1.0` → `v1.0.0` → `v2.0.0`）。
- 本项目基于 [MIT License](./LICENSE) 开源发布。
