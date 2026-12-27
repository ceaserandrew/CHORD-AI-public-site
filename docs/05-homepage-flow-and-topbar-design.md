# CHORD AI — 首页进入流架构决策 & Topbar 导航设计文档

> **文档编号**：`05-homepage-flow-and-topbar-design.md`  
> **状态**：设计定稿草案（待确认细节后进入代码实现）  
> **视觉参考资产**：`public/assets/aistudio/image_b8773429.png`（OpenAI 极简顶栏与大字号双栏编辑式 Mega-Menu 参考）  
> **关联文档**：[`01-project-spec-summary.md`](./01-project-spec-summary.md) · [`04-phase2-intro-detailed-design.md`](./04-phase2-intro-detailed-design.md)

---

## 第一部分：首页进入流与 Narrative Onboarding 架构决策（ADR-01）

### 1.1 决策结论（已确认）

> **核心交互规则**：
> 1. **首屏所见即 `"Discover the Patterns."`**：用户打开 CHORD AI 官网（`/`）后，第一眼看到的仍然是现有的 3D Glazed Mosaic Tiles 视觉首屏（`"Discover the Patterns."`）。
> 2. **向下滚动（Scroll Down）→ 常规极简编辑风官网主页**：用户在首屏直接向下滚动时，**不再**进入 12 幕滚动叙事，而是自然平滑地进入**正常的公司与产品介绍主页**（气质参考 OpenAI 与 Claude.ai：高留白、克制排版、清晰信息层级，快速了解 CHORD AI 的研究、产品、生态与公司动态）。
> 3. **主动点击（Click Opt-In）→ Narrative Onboarding 沉浸旅程**：只有当用户**明确点击**首屏或导航中的叙事入口按钮（如 `"Experience the Narrative"` / `"Enter the Journey"`）时，才会进入现有的 **12 幕以 Narrative 为主的 3D Onboarding 体验**（`01 Discover the Patterns.` → `12 Just Dive into IT.`）。

### 1.2 变更前后对比

| 维度 | 旧设计（Phase 2 初版） | 新决策（ADR-01 现行基线） |
| :--- | :--- | :--- |
| 打开 `/` 首屏 | Act 01 `"Discover the Patterns."`（3D 瓷砖世界） | **保持不变**：Act 01 `"Discover the Patterns."`（3D 瓷砖世界） |
| 用户在 `/` 向下滚动 | 劫持为 12 幕长卷电影叙事（`01 → 12`） | **直接进入正常官网介绍页面**（OpenAI / Claude.ai 编辑风主页） |
| 进入 12 幕 Narrative Onboarding | 默认被动进入，需点击 `Skip Intro` 跳过 | **主动点击进入**（Opt-In），如点击首屏叙事 CTA 跳转 `/journey`（或 `/intro`） |
| 对已有 3D 场景与音频资产的处理 | 位于 `/` | **完整保留全部 12 幕 3D 场景、镜头飞行、语音/音频与标题悬停简介**，迁移至独立 Narrative Onboarding 入口 |

### 1.3 产品与体验动因

1. **尊重首访者的信息获取效率**：绝大多数来自搜索、链接分享、学术合作或企业评估的访客，在首屏感受品牌气质后，本能的 `scroll down` 期待的是快速了解“CHORD AI 在做什么、有哪些研究与产品、如何接入或合作”。
2. **让 12 幕 Narrative 成为高意向的深度体验**：将 12 幕沉浸式 3D 叙事变为“点击进入”的仪式感入口，使愿意花时间沉浸阅读/聆听品牌世界观的用户获得完整无干扰的体验，同时避免普通访客产生“被滚动劫持”的焦虑。
3. **与极简 Topbar 体系浑然一体**：`/` 本身即标准官网首页，因此从打开页面的第一秒起即可呈现清晰优雅的全局 Topbar，不再割裂为“隐藏顶栏的 Intro”与“另一个主站”。

### 1.4 推荐路由与状态流转

```text
用户访问 `/`
 ├─ 首屏 Hero (100dvh): Act 01 "Discover the Patterns." (3D Glazed Mosaic Tiles)
 │   ├─ [Action A: Scroll Down] ──▶ 同页平滑过渡至 Editorial Overview Sections
 │   │                               (Research / Products / Architecture / Enterprise / Company / Footer)
 │   └─ [Action B: Click Narrative CTA] ──▶ 进入 Narrative Onboarding (`/intro` 或 `/journey`)
 │                                           ├─ 完整 12 幕 3D 滚动叙事 + 语音朗读 + 标题 Hover Bio Brief
 │                                           └─ 任意时刻可点击顶部返回主站，第 12 幕自然汇聚至主站各入口
 └─ 顶部 Global Topbar ──▶ 任意页面均可一键直达 5 大一级栏目与 23 个二级入口
```

---

## 第二部分：CHORD AI Topbar 导航设计文档

### 2.1 视觉参考解析与品牌转译

基于提供的视觉参考（`public/assets/aistudio/image_b8773429.png`），我们提炼其最核心的编辑美学原则，并转译为 **CHORD AI 专属的温润典藏级编辑风格**（借鉴结构清晰度与克制留白，不照搬品牌视觉）：

1. **单行极静顶栏（Quiet Single-Row Bar）**：
   - 无冗余徽章、无重阴影、无彩色渐变按钮、无下拉小箭头（`chevron`）噪音。
   - 品牌字标与 5 个一级栏目自左向右舒展排布，呼吸感充裕；激活态仅通过字色深浅区分（激活纯墨色 `#161513`，其余柔灰 `#6E6A63`），彻底杜绝圆角胶囊（Zero-Pill）。
2. **全宽双栏大字号编辑式下拉面板（Full-Width Editorial Mega-Menu）**：
   - 悬停或点击任意一级栏目时，在顶栏正下方无缝铺开全宽净面抽屉（与顶栏同底色，消除割裂框感）。
   - **左主栏（核心二级导航）**：顶部一枚极小克制的导引标签（如 `Explore Research` / `探索 研究`），下方以**大尺度编辑字号（28–32px）**垂直陈列该栏目的全部二级选项，行距舒朗、视觉聚焦极强；悬停其中一项时，其余同级项轻微降不透明度（`opacity: 0.42`），呈现出高级纸媒索引般的安静张力。
   - **右辅栏（定位摘要 / 核心亮点索引）**：顶部一枚同级导引标签（如 `Overview` / `Core Stack` / `Highlights`），下方以简洁中号列表展示各二级项的一句话定位或精选核心项目入口，提供上下文锚点而不堆砌营销卡片。
3. **CHORD AI 专属视觉落点**：
   - **材质底色**：主站与展开态抽屉沿用 CHORD AI 暖象牙档案纸画布（`#FAF9F6`）或极净白（`#FFFFFF`），配 `1px` 发丝级分割线（`#E5E2DA`）。
   - **字体系统**：品牌 Wordmark 与大尺度编辑强调沿用 CHORD AI 现有 **Anthropic Serif（`Source Serif 4`）** 与清晰无衬线 **`DM Sans`** 体系，技术标注/索引编号（如需要）使用 **`IBM Plex Mono`**。
   - **首屏融合态**：在 `/` 的 `"Discover the Patterns."` 3D 首屏未滚动、未展开菜单时，顶栏可保持极轻透明/半透暖白基底；一旦向下滚动或展开任意 Mega-Menu，立即平滑切换为纯实色画布，确保最高文字对比度。

---

### 2.2 完整信息架构（Information Architecture）

严格依据已确认的 **5 大一级栏目 + 23 个二级选项** 构建完整导航矩阵：

#### 1. 研究 — `Research`

| 二级选项（中） | 英文名称 | 定位说明 | 建议路由 |
| :--- | :--- | :--- | :--- |
| 研究概览 | Research Overview | 整体研究理念与方向 | `/research` |
| 研究方向 | Research Areas | 核心技术研究领域 | `/research/areas` |
| 技术报告 | Technical Reports | 论文、白皮书、技术报告 | `/research/reports` |
| 安全与可靠性 | Safety & Reliability | AI 安全与系统可靠性 | `/research/safety` |

- **右辅栏建议内容（遵循零虚构原则）**：`Research Pillars`（锚定已确立叙事维度，如 Ontology / Operators / Interaction / Architecture；论文列表在官方资料接入前不虚构标题）。

#### 2. 产品 — `Products`

| 二级选项 | 英文名称 | 定位说明 | 建议路由 |
| :--- | :--- | :--- | :--- |
| Thylas | Thylas | AI Dialogue System | `/products/thylas` |
| GSC | GSC | Persistent Context Infrastructure | `/products/gsc` |
| WAM | WAM | Agent Framework & Orchestration | `/products/wam` |
| CHORD Ecosystem | CHORD Ecosystem | 产品生态与技术体系 | `/products/ecosystem` |

- **右辅栏建议内容**：展示 4 项产品的极简定位对照列表（`Thylas — AI Dialogue System`、`GSC — Persistent Context Infrastructure`、`WAM — Agent Framework & Orchestration`、`CHORD Ecosystem — 产品生态与技术体系`），或随鼠标悬停左侧某产品动态高亮其一句话定位。

#### 3. 开发者 — `Developers`

| 二级选项（中） | 英文名称 | 定位说明 | 建议路由 |
| :--- | :--- | :--- | :--- |
| 文档 | Documentation | 技术文档 | `/developers/docs` |
| API Reference | API Reference | API 接口说明 | `/developers/api` |
| GitHub | GitHub | 开源项目（支持外链指示图标 `ArrowUpRight`） | 外链 / `/developers/open-source` |
| 快速开始 | Quickstart | 接入与使用指南 | `/developers/quickstart` |
| 社区 | Community | 开发者社区 | `/developers/community` |

- **右辅栏建议内容**：`Start Building` 快速路径提示（文档入口、Quickstart 导览、开源与社区入口说明）。

#### 4. 企业 — `Enterprise`

| 二级选项（中） | 英文名称 | 定位说明 | 建议路由 |
| :--- | :--- | :--- | :--- |
| 企业解决方案 | Solutions | 企业级 AI 解决方案 | `/enterprise/solutions` |
| Agent Infrastructure | Agent Infrastructure | 企业 Agent 基础设施 | `/enterprise/infrastructure` |
| 定制化部署 | Custom Deployment | 私有化与定制部署 | `/enterprise/deployment` |
| 合作伙伴 | Partners | 战略与技术合作 | `/enterprise/partners` |
| 联系我们 | Contact Sales | 商务咨询 | `/enterprise/contact` |

- **右辅栏建议内容**：`Enterprise Capabilities` 聚焦部署形态与合作方向概览（私有化部署、企业级 Agent 基础设施与商务对接入口）。

#### 5. 公司 — `Company`

| 二级选项（中） | 英文名称 | 定位说明 | 建议路由 |
| :--- | :--- | :--- | :--- |
| 关于我们 | About | 公司介绍 | `/company/about` |
| 使命与愿景 | Mission & Vision | 长期目标与理念 | `/company/mission` |
| 新闻与动态 | News | 公司与产品动态 | `/company/news` |
| 加入我们 | Careers | 招聘 | `/company/careers` |
| 联系我们 | Contact | 联系方式 | `/company/contact` |

- **右辅栏建议内容**：`From CHORD`（公司使命摘要，以及面向 Narrative Onboarding 的静谧入口 `"Experience the CHORD Narrative →"`）。

---

### 2.3 桌面端布局与尺寸规范（Desktop `>= 1024px`）

#### A. 顶栏容器（Topbar Shell）

```text
+--------------------------------------------------------------------------------------+
|  [64px height · max-w-1280px centered · px-6 md:px-10]                               |
|                                                                                      |
|  CHORD AI     Research   Products   Developers   Enterprise   Company      [Search]  |
|  (Wordmark)   └─────────────── 5 Primary Nav Items ─────────────────┘      (Utility) |
+--------------------------------------------------------------------------------------+
```

- **定位方式**：`fixed top-0 inset-x-0 z-50`（确保在 `/` 首屏及所有子页面高度与横轴位置 100% 锁定一致）。
- **高度**：桌面端固定 `64px`（`h-16`），移动端固定 `56px`（`h-14`）。
- **水平网格**：
  - 左侧区：Brand Wordmark（`CHORD AI`，点击回 `/` 顶部）+ `gap-10` 间距后紧接 5 个一级导航按钮（项间距 `gap-7`，单行不换行 `whitespace-nowrap`）。
  - 右侧 Utility 区（极简克制）：
    - 轻量搜索图标按钮（`Search`，`18px`，参照视觉参考图，支持后续接入站内快捷检索 / Command Palette）；
    - 可选轻量文本链接 `Narrative`（或仅放在首屏与 Company 抽屉内，避免右侧拥挤）。
- **三种背景态**：
  1. **Hero 顶部透明态**（仅 `/` 且 `scrollY < 24` 且 Mega-Menu 未打开）：`bg-[#FAF9F6]/72 backdrop-blur-md border-b border-transparent` —— 透出下方鲜艳瓷砖边缘，同时保障文字锐利可读。
  2. **滚动常驻态**（`scrollY >= 24` 或非首页）：`bg-[#FAF9F6]/94 backdrop-blur-md border-b border-[#E5E2DA]/85`。
  3. **Mega-Menu 展开态**：顶栏与下方抽屉合并为完全不透明的 `#FAF9F6`（去除顶栏与抽屉之间的分割线，仅在抽屉底缘保留一条 `1px` 发丝线 `#E5E2DA`），与参考图“一体纯白/暖纸面板”的克制感完全一致。

#### B. 展开式全宽 Mega-Menu 面板（Editorial Drawer）

```text
+--------------------------------------------------------------------------------------+
|  CHORD AI     Research   Products   Developers   Enterprise   Company        [🔍]    |
|               ────────                                                               |
|                                                                                      |
|  [pt-8 pb-12 · max-w-1280px centered · grid-cols-12]                                 |
|                                                                                      |
|  col-span-5 (左主栏: 严格左对齐对齐品牌/主栏基线)      col-span-5 (右辅栏: 留白错落)     |
|                                                                                      |
|  Explore Research  (12px muted)                      Positioning / Focus (12px muted)|
|                                                                                      |
|  Research Overview            (30px, tight)          整体研究理念与方向                 |
|  Research Areas               (30px, tight)          核心技术研究领域                   |
|  Technical Reports            (30px, tight)          论文、白皮书、技术报告             |
|  Safety & Reliability         (30px, tight)          AI 安全与系统可靠性               |
|                                                                                      |
+--------------------------------------------------------------------------------------+
░░░░░░░░░░░░░░ Subtle Page Backdrop Scrim (bg-[#161513]/14 · click to dismiss) ░░░░░░░░░
```

- **排版比例**：
  - 导引眉标（Eyebrow）：`12px`，`font-sans`（或 `font-mono` 极细追踪），色值 `#726E66`（`text-ink-muted`），下边距 `20px`。
  - 左主栏二级链接：`28px–32px`（`text-[1.75rem] lg:text-[2rem]`），字重 `400–500`，行高 `1.22`，字距 `-0.02em`，垂直间距 `space-y-3.5`。
    - 默认色 `#161513`；当光标悬停于左栏任意链接时，**非当前悬停项**平滑柔化至 `opacity-40`，当前项保持 `opacity-100`（并可同步在右栏突出显示其定位描述）。
  - 右辅栏定位/亮点列表：`14px–15px`，行高 `1.55`，中等字重（`font-medium`）标题 + 柔灰定位说明（`#4F4C46`），垂直间距 `space-y-3`。
- **内容克制红线**：
  - 绝不塞入缩略图卡片墙、彩色图标徽章、角标 `NEW` 或营销 Banner。
  - 若某栏目存在未提供正式资料的动态项（如论文标题、新闻条目），右辅栏仅展示真实的“定位导览”，绝不虚构任何论文名或版本号。

---

### 2.4 交互与动效规范（Interaction & Motion）

1. **打开与切换（零闪烁防误触）**：
   - **Hover Intent**：指针从页面进入一级导航按钮时，设 `90ms` 悬停意图延迟（避免快速滑过顶栏时意外弹出）；一旦任一面板已处于打开状态，**水平移动到另一一级栏目时延迟为 `0ms`**，面板内部内容即刻交叉淡换，面板外框高度平滑过渡，无关闭再打开的闪动。
   - **离开缓冲（Grace Buffer）**：指针离开顶栏与面板区域后，设 `140ms` 关闭宽限期，防止用户斜向移动鼠标进入面板时意外收起。
   - **Click 同样有效**：点击一级导航按钮可切换锁定展开/关闭（适配触控板轻点与平板设备）；再次点击已展开的一级项可关闭面板或进入该栏目总览页（建议：点击一级项切换展开，左栏第一项即为总览入口，清晰无歧义）。
2. **展开与收起曲线**：
   - 面板进场：`opacity: 0 → 1` + `translateY(-6px → 0)`，`220ms cubic-bezier(0.16, 1, 0.3, 1)`。
   - 遮罩层（Backdrop Scrim）：`opacity: 0 → 1`，`180ms ease-out`；点击遮罩任意位置立即关闭。
   - 面板内部切换栏目：文字轻微 `opacity: 0 → 1`（`140ms`），杜绝大幅度左右飞入。
   - `prefers-reduced-motion: reduce`：移除位移与时长，改为即时显隐。
3. **自动关闭时机**：
   - 路由跳转完成后自动关闭；
   - 按下 `Escape` 键立即关闭并将焦点归还至触发该面板的一级按钮；
   - 用户主动滚动页面超过 `48px` 时自动轻柔收起。

---

### 2.5 无障碍与键盘导航（Accessibility）

- 使用语义化 `<header>` + `<nav aria-label="Primary">`；每个一级触发器为 `<button type="button">`（避免链接与展开行为冲突），绑定：
  - `aria-expanded={isOpen}`
  - `aria-controls={panelId}`
  - `aria-haspopup="true"`
- 键盘操作完整支持：
  - `Enter` / `Space`：展开或收起当前一级栏目面板；
  - `ArrowRight` / `ArrowLeft`：在 5 个一级栏目间横向切换焦点（若面板已开，则同步切换内容）；
  - `ArrowDown`：展开面板并将焦点移入左栏第一个二级链接；
  - `Escape`：立即收起面板并恢复焦点至一级按钮；
  - `Tab` / `Shift+Tab`：自然顺序流过展开面板内的二级链接，离开面板后自动收起。
- 当前所处板块的一级栏目与对应二级项标明 `aria-current="page"` 及清晰视觉指示（极细底线或纯墨强调色）。

---

### 2.6 移动端与平板端适配（`< 1024px`）

- **顶栏（`56px`）**：左侧 `CHORD AI` 字标，右侧极简 `Search` 图标 + `Menu`（两道横线 / 关闭叉号切换），触控热区均 `>= 44×44px`。
- **全屏抽屉（Archival Full-Height Sheet）**：
  - 暖象牙实色背景 `#FAF9F6`，锁住背景滚动；
  - 5 个一级栏目以大号可展开手风琴（Accordion）列表呈现（`Research`、`Products`、`Developers`、`Enterprise`、`Company`），每次展开一项，平滑展示其下二级选项与简短定位副标；
  - 底部静谧区可放置 `"Enter CHORD Narrative"` 入口链接，保持与桌面端体验一致。

---

### 2.7 工程落地映射（供下一阶段编码参考）

正式进入开发时，将按以下模块化边界演进现有代码（本阶段仅存文档，尚未修改代码）：

1. **`lib/navigation.ts`**：升级导航配置数据结构，由原有扁平 5 项扩展为 `TOPBAR_SECTIONS`（5 大一级栏目 × 23 个二级项，包含 `id`、`label`、`labelZh`、`href`、`positioning`、`external`、`rightColumnHighlights`），并补充对应单元测试。
2. **`components/layout/GlobalTopbar.tsx`** + **`components/layout/TopbarMegaMenu.tsx`**：实现单行极静顶栏与全宽双栏编辑式 Mega-Menu，支持 hover-intent、平滑栏目切换、键盘导航与 Hero 透明融合态。
3. **`components/layout/MobileNavigation.tsx`**：升级为 5 栏目手风琴抽屉，完整覆盖 23 个二级入口。
4. **首页与 Narrative 入口解耦**：
   - `app/page.tsx`：首屏呈现 Act 01 `"Discover the Patterns."` Hero，向下滚动进入 CHORD AI 常规极简编辑风主页；点击叙事入口进入 `/intro`（或 `/journey`）。
   - `app/intro/page.tsx`（或 `/journey`）：承载现有完整的 12 幕 3D `IntroExperience`（含镜头飞行、语音朗读与标题悬停简介）。

---

### 2.8 已确认的 3 项实现细节

1. **顶栏与菜单语言呈现**：纯英文（`Research / Products / Developers / Enterprise / Company` 及全部 23 个二级入口）。
2. **右侧搜索图标**：保留顶部搜索按钮，点击弹出极简站内快捷搜索与导航跳转面板。
3. **Narrative Onboarding 触发方式与路由**：在 `/` 首屏 Act 01 `"Discover the Patterns."` 的 3D 场景之中置入一枚可交互的立体红色陶瓷箭头（3D Crimson Arrow，配合极轻下标 `"Enter the Narrative"`），悬停产生立体前冲与微光反馈，点击即进入 `/narrative` 沉浸式 12 幕 3D 叙事旅程（且进入 `/narrative` 后不再显示该首页入口箭头）。
