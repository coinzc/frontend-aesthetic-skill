# Changelog

记录本项目的资料入库、原则新增/修订、冲突仲裁及 Skill 版本演进。

## [2.1.0] - 2026-12-28

### Added — 六大世界级设计系统 Design DNA 深度融入与基因调用引擎
- **六大标杆网站实证调研与独立拆解（`SRC-008`..`SRC-013`）**：基于活体官网 Light/Dark 实拍截图、实测计算样式与官方文档，完成 6 份独立溯源笔记并登记入库：
  - `SRC-008` [Apple Human Interface Guidelines](./01-research/notes/SRC-008-apple-hig.md)
  - `SRC-009` [Google Material Design 3](./01-research/notes/SRC-009-material-design-3.md)
  - `SRC-010` [Microsoft Fluent 2](./01-research/notes/SRC-010-microsoft-fluent-2.md)
  - `SRC-011` [IBM Carbon Design System](./01-research/notes/SRC-011-ibm-carbon.md)
  - `SRC-012` [Atlassian Design System](./01-research/notes/SRC-012-atlassian-design-system.md)
  - `SRC-013` [Ant Design](./01-research/notes/SRC-013-ant-design.md)
- **横向综合与跨体系冲突仲裁**：新增 [`02-knowledge-base/design-system-dna-synthesis.md`](./02-knowledge-base/design-system-dna-synthesis.md)（十大跨项目通用设计原则 + 防“缝合怪”兼容性矩阵），在 [`01-research/conflict-log.md`](./01-research/conflict-log.md) 新增 5 项跨设计系统冲突仲裁（`CONF-017`..`CONF-021`，累计 21 项全部 `resolved`）。
- **设计基因调用引擎与 6 套按需加载 DNA 模块**（`frontend-aesthetic-skill/` 增至 **34 个模块**，0 断链）：
  - 新增 [`frontend-aesthetic-skill/knowledge/design-dna-engine.md`](./frontend-aesthetic-skill/knowledge/design-dna-engine.md)（十大通用律 + 情境选基因算法 + 反机械拼接硬门控）；
  - 新增 6 套独立精简基因档案：`dna/{apple-hig,material-3,fluent-2,ibm-carbon,atlassian,ant-design}.md`（每次建页严格仅加载 `0–1` 套主基因 + 至多 `1` 项兼容微基因，零上下文膨胀）。
- **升级前完整可回滚备份**：完整保留原版 Skill 至 [`05-backups/frontend-aesthetic-skill-v2.0.0/`](./05-backups/frontend-aesthetic-skill-v2.0.0/)。
- **BM-07 & BM-08 跨风格双组公平隔离 A/B 实测对比**：
  - **BM-07（暗色工程工作站 · *声脉 · SONARFIELD*）**：`v2.0.0`（[`bm07-ab-baseline-v2.0.html`](./03-benchmarks/cases/bm07-ab-baseline-v2.0.html)）vs. `v2.1.0`（[`bm07-ab-upgraded-v2.1.html`](./03-benchmarks/cases/bm07-ab-upgraded-v2.1.html)，自主选定 `Premium Technology + IBM Carbon`），总分 `44.2 → 47.8`（[`BM-07-v2.0-vs-v2.1-ab-audit.md`](./03-benchmarks/reviews/BM-07-v2.0-vs-v2.1-ab-audit.md)），反哺 Pitfall #11。
  - **BM-08（日间明亮消费旗舰 · *晴境 · SOLIS*）**：`v2.0.0`（[`bm08-ab-baseline-v2.0.html`](./03-benchmarks/cases/bm08-ab-baseline-v2.0.html)）vs. `v2.1.0`（[`bm08-ab-upgraded-v2.1.html`](./03-benchmarks/cases/bm08-ab-upgraded-v2.1.html)，自主选定 `Organic Design + Apple HIG + Atlassian Subtle/Bold`），总分 `45.7 → 47.0`（[`BM-08-light-style-v2.0-vs-v2.1-ab-audit.md`](./03-benchmarks/reviews/BM-08-light-style-v2.0-vs-v2.1-ab-audit.md)），证实跨风格自适应分化力并反哺 Pitfall #12。

### Changed
- **升级核心路由与实现 Token**：更新 [`frontend-aesthetic-skill/SKILL.md`](./frontend-aesthetic-skill/SKILL.md) 至 **v2.1.0**（7 行 Design Brief 引入主基因、单一海拔制、同心曲率家族与单一签名表达瞬间）；增强 `implementation/{color-tokens,interactive-states,typography-tokens,layout-and-motion}.md`（补齐 Seed→Map→Alias 三层派生、三套海拔制、M3 `currentColor` State Layers、暗色亮主钮深墨反转、Atlassian `Subtle/Bold` 与 `2–4px` 微位移编排、Apple 同心圆角公式、Fluent 四态材质、Carbon `Productive/Expressive` 双模与 `body-compact`、Ant `14px/22px` 中英基线），同步升级 `references/{excellent-examples,anti-patterns}.md`、`evaluation/audit-rubric.md` 及全局已安装插件包至 **v2.1.0**。

## [2.0.0] - 2026-12-26

### Added — `frontend-aesthetic-skill` v2.0.0 架构瘦身、Product UI 补全与确定性视觉审计
- **反骨架同质化引擎**：新增 [`frontend-aesthetic-skill/knowledge/layout-archetypes.md`](./frontend-aesthetic-skill/knowledge/layout-archetypes.md)（7 套结构异质页面/首屏原型与区块节奏规则），并在全部风格切片中绑定推荐原型，打破隐性“左文右图 Split-Hero + 三列卡片”收敛。
- **高密度 Product UI 与交互状态体系**：
  - 新增第 10 套独立风格切片 [`frontend-aesthetic-skill/styles/product-ui.md`](./frontend-aesthetic-skill/styles/product-ui.md)（35%–50% 紧凑结构通道、粘性表头与数据表格规范）；
  - 新增 [`frontend-aesthetic-skill/implementation/interactive-states.md`](./frontend-aesthetic-skill/implementation/interactive-states.md)（Light/Dark 四态语义色板、双环 `:focus-visible`、禁用/骨架加载/空/错态、触控尺寸底线与 Tailwind v4 `@theme inline` 桥接）。
- **零依赖自动化视觉验收脚本**：新增 [`frontend-aesthetic-skill/scripts/visual_audit.mjs`](./frontend-aesthetic-skill/scripts/visual_audit.mjs)（Node 22+ 原生 CDP + Edge/Chrome Headless），一条命令生成多视口截图、无损 Rec.709 灰度图与 `8px` 模糊图，并确定性拦截横向溢出、WCAG AA 对比度（含 `<nav>` 优先级劫持）、可见破图、`NSimSun` 字体回退与 `prefers-reduced-motion` 缺失。
- **BM-06 端到端闭环实测**：新增 [`bm06-product-workbench.html`](./03-benchmarks/cases/bm06-product-workbench.html)（*Meridian Ops* 高密度工作台）与 [`bm06-editorial-index.html`](./03-benchmarks/cases/bm06-editorial-index.html)（*Monolith Press* 非 Split-Hero 巨字索引目录页），经 `visual_audit.mjs` V1→V2 零 P0/P1 闭环验证，归档评审报告 [`03-benchmarks/reviews/BM-06-v2-product-ui-and-archetype-audit.md`](./03-benchmarks/reviews/BM-06-v2-product-ui-and-archetype-audit.md)。

### Changed
- **按任务路由与去重瘦身**：升级 [`frontend-aesthetic-skill/SKILL.md`](./frontend-aesthetic-skill/SKILL.md) 引入 Profile A/B/C 三档按需加载，合并 `visual-checklist.md` + `aesthetic-rubric.md` 为单一真相源 [`evaluation/audit-rubric.md`](./frontend-aesthetic-skill/evaluation/audit-rubric.md)（内置“先列 3 项最弱点”反自评分膨胀机制），单次完整建页加载量较 v1.0.0 降低 **> 52%**（`~90 KB → ~42.5 KB`）。
- **运行时 100% 自包含净化**：彻底剥离运行时 Skill 中 372 处仓库内部编号（`SRC/CONF/BM` 及原则卡 ID）、4 处悬空外部链接与高噪音学术黑话，同步镜像更新本地插件包并升级 `plugin.json` 至 `2.0.0`。
- **视觉资产降级律**：升级 [`knowledge/photography-and-framing.md`](./frontend-aesthetic-skill/knowledge/photography-and-framing.md) 新增无图三级降级阶梯，明确禁止手绘廉价几何 SVG 冒充摄影或画廊艺术品。

## [1.0.0] - 2026-12-26

### Added — `frontend-aesthetic-skill` v1.0.0 正式封版（24 个循证可执行模块）
- 补齐 `frontend-aesthetic-skill/references/` 经典正反案例库：
  - [`references/excellent-examples.md`](./frontend-aesthetic-skill/references/excellent-examples.md)（汇聚 7 部原典专著 + `BM-01`..`BM-05` + 敦煌专题实战的优秀案例感知解剖与前端迁移法则）
  - [`references/anti-patterns.md`](./frontend-aesthetic-skill/references/anti-patterns.md)（条件化反 AI 模板护栏 + 10 项来自 `BM-01`..`BM-05` 与敦煌实战的真实浏览器 V1→V2 翻车与永久工程护栏）
- 补齐 10 维度量化诊断量表：
  - [`evaluation/aesthetic-rubric.md`](./frontend-aesthetic-skill/evaluation/aesthetic-rubric.md)（10 维度 1–5 分行为锚点、50 分制 `≥ 42` 发布基线、P0/P1/P2 否决闸门与强制「观察事实 → 归因原则 → 可执行修复」报告模板）
- 端到端真实文化实战验证（`04-showcases/dunhuang-grottoes/`）：
  - 基于 `frontend-aesthetic-skill` 从零完成敦煌石窟文化数字志 [`index.html`](./04-showcases/dunhuang-grottoes/index.html)，集成 11 幅人工核验的 Wikimedia Commons 高清公版壁画/九层楼图版、窟内微光/昼光双光源模拟、四味矿物颜料氧化谱与 `36.3%` 防截肢飞天横向长卷画廊，并经 Edge 桌面/移动端与灰度骨架 V1→V2 自审闭环。

### Changed
- 升级 [`frontend-aesthetic-skill/SKILL.md`](./frontend-aesthetic-skill/SKILL.md) 至 **v1.0.0**，完整接入全部 24 个模块路由与量化验收门控；同步更新 [`evaluation/iteration-workflow.md`](./frontend-aesthetic-skill/evaluation/iteration-workflow.md) 与根目录 [`README.md`](./README.md)。

## [0.9.0] - 2026-12-26

### Added
- 将 [`frontend-aesthetic-skill/`](./frontend-aesthetic-skill/) 升级至 **v0.5**（累计 **21 个循证可执行模块**），补齐最后 2 套独立风格切片并接入 `SKILL.md` 一级路由，实现与 [`02-knowledge-base/style-matrix.md`](./02-knowledge-base/style-matrix.md) 的 **9/9 独立视觉风格 100% 全覆盖且全部通过浏览器实测隔离验收**：
  - [`styles/modernist-design.md`](./frontend-aesthetic-skill/styles/modernist-design.md)（现代主义设计 · 建筑诚实性、形式追随功能同构与克制单顶光平面微影）
  - [`styles/experimental-typography.md`](./frontend-aesthetic-skill/styles/experimental-typography.md)（实验性字体设计 · 纪念碑级字形雕塑、图形透明叠印与铁壁 Utility 安全区）
- 完成第五套同题风格隔离实测套件 **BM-05**（`passed (v2)`，同一命题 *FORM & FREQUENCY 2026* 跨 Modernist Design / Experimental Typography 隔离验证，由 Microsoft Edge Chromium 无头引擎实测渲染）：
  - [`bm05-modernist-design.html`](./03-benchmarks/cases/bm05-modernist-design.html) / [`bm05-experimental-typography.html`](./03-benchmarks/cases/bm05-experimental-typography.html)
  - 完整 10 维度评审与 V1→V2 闭环修正报告：[`03-benchmarks/reviews/BM-05-modernist-experimental-audit.md`](./03-benchmarks/reviews/BM-05-modernist-experimental-audit.md)（归档 4 张定版彩色截图与 4 张灰度/模糊体检图）。

## [0.8.1] - 2026-12-26

### Added
- 使用本机 Microsoft Edge Chromium 无头引擎完成 **`BM-04`** 完整可视化实测闭环（`passed (v2)`）：
  - 归档 4 张 `1440×900` 定版彩色截图 + 4 张 Pillow 无损灰度骨架与高斯模糊重心检测图至 `03-benchmarks/screenshots/bm04/`；
  - 沉淀完整 10 维度评审与 V1→V2 闭环修正报告：[`03-benchmarks/reviews/BM-04-color-context-audit.md`](./03-benchmarks/reviews/BM-04-color-context-audit.md)。

### Changed
- 修复 `BM-04` V1 实测暴露的 3 项真实缺陷并复检通过：
  1. `BM-04B` 中明度芥末赭条带上的 `ORDER ISSUE 04` CTA 灰度融灰与对比度偏低 → 将 `--salmon-warm` 下沉至 `oklch(0.510 0.146 28)`、`--ochre-mid` 微提至 `0.750`（AA `> 5.4:1`，灰度分离 `ΔL = 0.24`）；
  2. `BM-04A` 页脚非交互圆点改配 `--voice-moss`，保持焦柿红 100% 同色引力锁定；
  3. 净化两页页脚与版记中的内部色彩代码与 CSS 术语。
- 将 `COLOR-10..12`、`AD-01`、`MAT-02` 全部升级为 `[实测验证]`——当前全库 **31/31（100%）原则卡全部通过真实浏览器渲染验收**。
- 将 `BM-04` 实测规律（中明度双极条带叠加彩色 CTA 须满足 `L ≤ 0.52` 且 `ΔL ≥ 0.22`）反哺写入 [`frontend-aesthetic-skill/knowledge/color-decision-engine.md`](./frontend-aesthetic-skill/knowledge/color-decision-engine.md)（Skill 升级至 **v0.4.1**）。

## [0.8.0] - 2026-12-26

### Added
- 完成 3 部新入库经典专著 100% 精读与权威拆解笔记沉淀（累计 **7 部专著全部 `integrated`**）：
  - `SRC-005`（Ellen Lupton & Jennifer Cole Phillips, *Graphic Design: The New Basics*, 2nd Ed.）：[`01-research/notes/SRC-005-lupton-graphic-design-new-basics.md`](./01-research/notes/SRC-005-lupton-graphic-design-new-basics.md)
  - `SRC-006`（Molly Bang, *Picture This: How Pictures Work*, 25th Anniv. Ed.）：[`01-research/notes/SRC-006-bang-picture-this.md`](./01-research/notes/SRC-006-bang-picture-this.md)
  - `SRC-007`（Stephen Shore, *The Nature of Photographs: A Primer*, 2nd Ed.）：[`01-research/notes/SRC-007-shore-nature-of-photographs.md`](./01-research/notes/SRC-007-shore-nature-of-photographs.md)
- 新增 **5 张核心结构化原则卡片**（全库累计 **31 张**：26 张 `[实测验证]` + 5 张 `[待验证]` 待 `BM-04` 浏览器截图闭环）：
  - `COLOR-10`：环境光色、反射色、暗部低明度分离与暗底视锥休眠律
  - `COLOR-11`：极简正交角色、非常规高级配色逻辑与同色引力法则
  - `COLOR-12`：七因子上下文驱动配色决策与反 AI 模板化条件护栏
  - `AD-01`：摄影四维语法、心理空间解耦与防拼贴感（Anti-Collaging）图文融合
  - `MAT-02`：物理/图形/数字三态透明度、排版光学肌理与“洁净骨架+物理质感”系统
- 在 [`01-research/conflict-log.md`](./01-research/conflict-log.md) 新增 5 项跨源冲突仲裁（`CONF-012`..`CONF-016`，累计 16 项全部 `resolved`）。
- 将 [`frontend-aesthetic-skill/`](./frontend-aesthetic-skill/) 升级至 **v0.4**（累计 **19 个循证可执行模块**）：
  - 新增 [`knowledge/color-decision-engine.md`](./frontend-aesthetic-skill/knowledge/color-decision-engine.md)（7 因子上下文配色引擎 + 条件化反 AI 模板护栏 + 6 套非模板高阶配色架构 + 6 步自主配色评审闭环）；
  - 新增 [`knowledge/photography-and-framing.md`](./frontend-aesthetic-skill/knowledge/photography-and-framing.md)（摄影四维语法 + 防 Collaging + 三态透明度）；
  - 升级 `SKILL.md`、`knowledge/color-theory.md`、`evaluation/visual-checklist.md` 及全部 7 套 `styles/*.md`（完整补齐「图像气质」规范）。
- 构建 `BM-04` 上下文驱动非常规配色验证病例（[`bm04-botanical-fermentation-lab.html`](./03-benchmarks/cases/bm04-botanical-fermentation-lab.html) 与 [`bm04-acoustic-architecture-journal.html`](./03-benchmarks/cases/bm04-acoustic-architecture-journal.html)），待重启 Chrome 远程调试连接后执行实测截图验收。

### Changed
- 100% 补齐 [`02-knowledge-base/style-matrix.md`](./02-knowledge-base/style-matrix.md) 的最后一块空白列「图像气质」（现 8 大维度 × 9 大风格零 `_待提炼_` 占位）。

## [0.7.0] - 2026-12-26

### Added
- 将 [`frontend-aesthetic-skill/`](./frontend-aesthetic-skill/) 升级至 **v0.3**（累计 **17 个循证可执行模块**），新增 4 套独立风格切片并接入 `SKILL.md` 一级路由（总计 **7 套独立且均通过实测验证的风格体系**）：
  - [`styles/japanese-minimalism.md`](./frontend-aesthetic-skill/styles/japanese-minimalism.md)（日式极简美学 · 间 Ma 留白与软边界）
  - [`styles/gallery-aesthetic.md`](./frontend-aesthetic-skill/styles/gallery-aesthetic.md)（艺术画廊视觉 · `C=0` 绝对中性白盒子载体）
  - [`styles/organic-design.md`](./frontend-aesthetic-skill/styles/organic-design.md)（自然有机美学 · 暖砂岩陶土色、变率有机曲线与“锐利之盐”排印）
  - [`styles/contemporary-art.md`](./frontend-aesthetic-skill/styles/contemporary-art.md)（当代艺术视觉 · 尖锐化 Prägnanz、色块句法冲突、赫林锐边影与严格实用安全区）
- 完成第三套同题风格隔离实测套件 **BM-03**（`passed (v2)`，同一命题 *MIZU PAVILION 2026* 跨 4 套新增独立风格隔离验证）：
  - [`bm03-japanese-minimalism.html`](./03-benchmarks/cases/bm03-japanese-minimalism.html) / [`bm03-gallery-aesthetic.html`](./03-benchmarks/cases/bm03-gallery-aesthetic.html) / [`bm03-organic-design.html`](./03-benchmarks/cases/bm03-organic-design.html) / [`bm03-contemporary-art.html`](./03-benchmarks/cases/bm03-contemporary-art.html)
  - 完整 10 维度评审与 V1→V2 CTA 对比度修复闭环报告：[`03-benchmarks/reviews/BM-03-four-style-isolation-audit.md`](./03-benchmarks/reviews/BM-03-four-style-isolation-audit.md)（归档 8 张定版彩色截图与 4 张灰度骨架图）。

### Changed
- 同步对齐 `styles/premium-technology.md` 的暗色三阶 `oklch()` 区间至 `BM-02` 实测值（`0.132 / 0.165 / 0.214`）。

## [0.6.0] - 2026-12-26

### Added
- 完成第二套可视化基准验证套件 **BM-02**（`passed (v2)`），全面实测 `frontend-aesthetic-skill/` v0.2 新增的构图、空间、光影、动效、中文双语排印、复杂视觉叠字与 `390×844` 移动端适配：
  - [`03-benchmarks/cases/bm02-gallery-cjk-bilingual.html`](./03-benchmarks/cases/bm02-gallery-cjk-bilingual.html)（`BM-02A`：暖石双语建筑光影特展，实测薄膜暗幕叠字、1.618:1 黄金分栏、去轮廓争夺 3 卡图版、三平面粘性玻璃、~30% 防截肢卷轴与 Gamma Motion 弹窗）
  - [`03-benchmarks/cases/bm02-dark-optical-console.html`](./03-benchmarks/cases/bm02-dark-optical-console.html)（`BM-02B`：暗色光学光度控制台，实测 3 阶暗色纵深、凸起/凹面可供性、伦勃朗膜色发光、三角图标 `+0.08em` 光学居中与侧滑校准抽屉）
  - 沉淀完整 10 维度评审与 V1→V2 闭环修正报告 [`03-benchmarks/reviews/BM-02-composition-space-motion-cjk-audit.md`](./03-benchmarks/reviews/BM-02-composition-space-motion-cjk-audit.md)（归档 10 张定版彩色截图与 3 张无损灰度骨架体检图）。

### Changed
- 将全部 9 张新验证原则卡（`COMP-02..04`、`SPACE-01..02`、`MAT-01`、`EMO-02`、`UI-01`、`TYPO-07`）状态升级为 `[实测验证]`——当前全库 **26/26（100%）原则卡完成浏览器实测验证**。
- 将 `BM-02` 实测反哺写回 [`frontend-aesthetic-skill/`](./frontend-aesthetic-skill/)（升级至 **v0.2.1**）：
  - `implementation/color-tokens.md`：抬升暗色凹面槽 Weber-Fechner 地板至 `L = 0.132`（底面 `0.165`），防止 2.2 Gamma 屏死黑坍塌；
  - `implementation/typography-tokens.md`：补充 Windows 离线中文解剖回退栈（`STSong` 优先于 `SimSun`、`Microsoft YaHei / DengXian`）及中文引言/导语防孤尾规则；
  - `implementation/layout-and-motion.md`：补充 `390px` 移动端工具栏 `white-space: nowrap` 与卡片头纵向堆叠防护。

## [0.5.0] - 2026-12-26

### Added
- 完成 `SRC-004`（Rudolf Arnheim, *Art and Visual Perception: A Psychology of the Creative Eye*, 1974 修订扩充版，全书 520 页 / 10 章完整精读），沉淀全书权威拆解笔记 [`01-research/notes/SRC-004-arnheim-art-and-visual-perception.md`](./01-research/notes/SRC-004-arnheim-art-and-visual-perception.md)。
- 新增 8 张核心结构化原则卡片（累计 **26 张**，完整拓展 `COMP`、`SPACE`、`MAT`、`EMO`、`UI` 五大模块）：
  - `COMP-02`：容器隐形骨架、多因子光学配重与各向异性校准
  - `COMP-03`：双向 Prägnanz、结构特征简洁度与容器切分防撕裂
  - `COMP-04`：动态张力、斜度三级阶梯与全局主动脉一致性
  - `SPACE-01`：图底九因子协同、轮廓竞争解耦与负空间图形化
  - `SPACE-02`：深度经济性、重叠完整性与三平面知觉透明
  - `MAT-01`：光影物理知觉：Hering 软边律、彩色阴影与伦勃朗相对辉光
  - `EMO-02`：跨模态结构同构与全局表现主题统领
  - `UI-01`：前端动效知觉物理：速度-尺度正比、零延迟因果与参照系诱导
- 在 [`01-research/conflict-log.md`](./01-research/conflict-log.md) 新增 4 项跨源核心冲突仲裁（`CONF-008` 至 `CONF-011`，累计 11 项全部 `resolved`）。
- 将 [`frontend-aesthetic-skill/`](./frontend-aesthetic-skill/) 增量升级至 **v0.2**（共 13 个循证模块）：
  - 新增 [`knowledge/composition.md`](./frontend-aesthetic-skill/knowledge/composition.md)、[`knowledge/spatial-design.md`](./frontend-aesthetic-skill/knowledge/spatial-design.md) 与 [`implementation/layout-and-motion.md`](./frontend-aesthetic-skill/implementation/layout-and-motion.md)。

### Changed
- 增量升级 `COLOR-02`（v0.2，合入 Liebmann 等明度胶质融化律与离散辨识 6 色上限）与 `COLOR-06`（v0.2，合入同化 vs 同时对比双尺度感受野分界律）。
- 循证补齐 [`02-knowledge-base/style-matrix.md`](./02-knowledge-base/style-matrix.md) 的「网格与比例」「空间与留白」「材质与光影」「交互与动效」四列（「图像气质」列保持 `_待提炼_`）；同步升级 `SKILL.md`、`color-theory.md`、3 套 `styles/*.md` 与 `visual-checklist.md`。
- 将 [`01-research/source-registry.md`](./01-research/source-registry.md) 中首批全部 4 部经典专著（`SRC-001`..`SRC-004`）状态更新为 `integrated`。

## [0.4.0] - 2026-12-26

### Added
- 正式编译并落地模块化可执行 Skill [`frontend-aesthetic-skill/`](./frontend-aesthetic-skill/) **v0.1 MVP**（严格循证、零空洞占位文件，基于渐进披露与正向指令规范）：
  - 主控流程与路由指针：[`frontend-aesthetic-skill/SKILL.md`](./frontend-aesthetic-skill/SKILL.md)
  - 核心知识底座：[`knowledge/color-theory.md`](./frontend-aesthetic-skill/knowledge/color-theory.md)、[`knowledge/typography.md`](./frontend-aesthetic-skill/knowledge/typography.md)
  - 3 套独立风格切片：[`styles/luxury-editorial.md`](./frontend-aesthetic-skill/styles/luxury-editorial.md)、[`styles/swiss-design.md`](./frontend-aesthetic-skill/styles/swiss-design.md)、[`styles/premium-technology.md`](./frontend-aesthetic-skill/styles/premium-technology.md)
  - 前端 Token 实现规范：[`implementation/color-tokens.md`](./frontend-aesthetic-skill/implementation/color-tokens.md)、[`implementation/typography-tokens.md`](./frontend-aesthetic-skill/implementation/typography-tokens.md)
  - 10 维度视觉评审与闭环协议：[`evaluation/visual-checklist.md`](./frontend-aesthetic-skill/evaluation/visual-checklist.md)、[`evaluation/iteration-workflow.md`](./frontend-aesthetic-skill/evaluation/iteration-workflow.md)
- 完成首套同主题异风格对比基准测试 **BM-01**（[`03-benchmarks/cases/`](./03-benchmarks/cases/) 3 个独立风格页面 + `03-benchmarks/screenshots/bm01/` 7 张实拍渲染图与 3 张无损灰度骨架体检图）。
- 沉淀完整 10 维度视觉评审与 V1→V2 迭代闭环报告 [`03-benchmarks/reviews/BM-01-color-typography-audit.md`](./03-benchmarks/reviews/BM-01-color-typography-audit.md)。

### Changed
- **实测反哺升级**：根据 `BM-01` 真实渲染暴露的缺陷，将「跨平台解剖级零宋体污染字体回退链（`Cascadia Mono`/`Bodoni MT`/`Bahnschrift`）」与「Chromium 悬挂标点 `@supports` 降级」反哺至 `TYPO-02`（v0.2）、`TYPO-05`（v0.2）、`TYPO-06`（v0.2）及 `frontend-aesthetic-skill/implementation/typography-tokens.md`。
- 将 17 张已实测验证原则卡片（`COLOR-01..09`, `COMP-01`, `EMO-01`, `TYPO-01..06`）状态晋升为 `[实测验证]`，`TYPO-07` 晋升为 `[部分实测验证]`。

## [0.3.0] - 2026-12-26

### Added
- 完成 `SRC-002`（Johannes Itten, *The Art of Color*, 1973 修订英译版）全书精读，沉淀溯源笔记 [`01-research/notes/SRC-002-itten-art-of-color.md`](./01-research/notes/SRC-002-itten-art-of-color.md)。
- 完成 `SRC-003`（Gavin Ambrose & Paul Harris, *Basics Design 03: Typography*, 2005）全书精读，沉淀溯源笔记 [`01-research/notes/SRC-003-ambrose-harris-typography.md`](./01-research/notes/SRC-003-ambrose-harris-typography.md)。
- 新增 12 张结构化原则卡片（累计 18 张，完整覆盖首批 **Color + Typography** 底座及关键跨模块桥梁）：
  - `COLOR-07`：七大色彩对比主轴选择与对比收敛法则
  - `COLOR-08`：纯色固有明度抛物线、四路径降纯与色球过渡法则
  - `COLOR-09`：同时对比的四向工程调控与中性灰抗串色律
  - `EMO-01`：色彩表现的五维情境调制与客观功能优先
  - `COMP-01`：明度平面分组、同时图式与贴边/悬浮锚定
  - `TYPO-01`：字形解剖、X-Height 光学尺度与大小写扫描定律
  - `TYPO-02`：字体分类人格图谱与“功能-表达”职责隔离
  - `TYPO-03`：字体层级克制法则与“黄金对比区间”配对系统
  - `TYPO-04`：行距呼吸曲线、文字灰度与尺度联动字距
  - `TYPO-05`：对齐锚点、视觉河流诊断与段落微结构
  - `TYPO-06`：专业微排版工艺（数字体系、连字、真标点与多语言弹性）
  - `TYPO-07`：辨识度（Legibility）vs. 叙事可读性（Readability）及载体适配
- 在 [`01-research/conflict-log.md`](./01-research/conflict-log.md) 完成 7 项跨资料核心冲突仲裁（`CONF-001` 至 `CONF-007`）。

### Changed
- 增量升级 `COLOR-03`（v0.2）：合入 Itten 极小面积强调色“防御性高亮”、满纯度比例前提、明暗底面积反比律及图底翻转机制。
- 增量升级 `COLOR-05`（v0.2）：合入 Itten 黑白底空间进退完全反转律。
- 依据 `SRC-001`..`SRC-003` 循证填充 [`02-knowledge-base/style-matrix.md`](./02-knowledge-base/style-matrix.md) 的「色彩与面积比」「字体与排版节奏」与「严禁混入的异质元素」列（其余未研究维度保持 `_待提炼_`）。

## [0.2.0] - 2026-12-26

### Added
- 登记首批 4 本核心 PDF 专著（`SRC-001` 至 `SRC-004`）至 [`01-research/source-registry.md`](./01-research/source-registry.md)。
- 完成 `SRC-001`（Josef Albers, *Interaction of Color* 50th Anniversary Ed.）全书正文及图版精读，沉淀溯源拆解笔记 [`01-research/notes/SRC-001-albers-interaction-of-color.md`](./01-research/notes/SRC-001-albers-interaction-of-color.md)。
- 提炼首批 6 张 `COLOR` 底层原则卡片（`COLOR-01` 至 `COLOR-06`）。

## [0.1.0] - 2026-12-26

### Added
- 初始化四层仓库骨架（`00-inbox/`、`01-research/`、`02-knowledge-base/`、`03-benchmarks/`）。
- 建立资料台账、冲突日志、单份资料拆解模板、原则卡片模板与多风格隔离矩阵框架。
