# CHORD AI Official Website — Specification & Prompt Key Points Summary

> 本文档提炼自初始构建需求文档《CHORD AI Official Website — Initial Build Specification》，用于后续各开发阶段的快速对齐与审查。

---

## 1. 项目定位与核心目标

- 打造 **CHORD AI** 官方网站：不是常规 AI SaaS 创业公司模板，而是面向前沿研究的 AI 机构门户，清晰传递其愿景、研究哲学、产品体系、组织原则与技术抱负。
- **核心叙事**：*“The experience should invite people into a newer world. The website should show them what we are building to get there.”*
- **严格事实原则**：后续将单独提供公司文档、参考资料与品牌信息，所有公司相关内容必须以此为**唯一事实来源（Source of Truth）**，**严禁虚构**任何公司事实、研究成果、论文、产品功能、合作机构、团队履历、融资信息、数据指标或客户证言。

---

## 2. 双重视觉识别体系（Dual Visual Identity）

网站刻意由两种截然不同但内在相连的视觉语言组成，不可强行拉平为单一风格：

### A. Intro（`/`）— Organic Kinetic Systems（有机动态系统）
- **定调**：沉浸式、实验性、极具视觉野心的品牌进入体验，宛如踏入一个不断演化的图案、结构与互联系统世界。
- **视觉语言**：有机形态与自然结构、动态与迷幻（psychedelic）视觉规律、生成式计算艺术、实验性编辑排版、电影级场景拓扑变换。
- **核心艺术命题**：**Different worlds. Different materials. Underlying structural connections.（不同世界，不同材质，共享底层结构关联。）**

### B. Main Website（其余页面）— Minimalist AI Editorial Design（极简 AI 编辑风）
- **参考精神**：借鉴 OpenAI（编辑清晰度）与 Claude.ai（克制、温润、精致的界面气质）的设计原则，但绝不照搬布局、品牌或资产。
- **视觉语言**：极简构图、充裕留白、顶级排版层次、克制中性色板、微妙交互、精致优雅的顶栏导航、强编辑感呈现，在技术深度与人类可读性之间取得平衡。

### C. 两大体系的连接纽带
- 共享排版原则、Logo 与品牌资产、底层几何母题（pattern-derived motifs）、精选品牌色、动效语言与一致的语调。
- **视觉强度梯度矩阵**：

| 页面路由 | 页面名称 | 视觉强度 | 核心目标 |
| :--- | :--- | :--- | :--- |
| `/` | Intro | **Very High** | 品牌世界观体验与情绪叙事 |
| `/research` | Research | **Moderate** | 学术探索、研究问题与知识公信力 |
| `/products` | Products | **Low to Moderate** | 产品能力、场景、设计原则与使用体验（信息充足时配独立详情页） |
| `/organization` | Organization | **Moderate** | 多线程、互联协作型组织哲学（非传统层级架构图） |
| `/about` | About CHORD | **Low to Moderate** | 愿景、底层原则、长期抱负与编辑化/哲学化品牌故事 |
| `/collaborate` | Collaborate | **Low** | 面向研究者、工程师、独立研究组与机构的清晰协作入口 |

---

## 3. Intro 页面核心规范要点

1. **连续动态场景序列**：以共享视觉语法串联不同材质世界（如重复陶砖、繁茂植物花园、有机分支、几何镶嵌、科学与知识网络、互联智能体结构、计算与半导体晶圆图案、抽象建筑空间）。
2. **结构性场景转场（拒绝简单淡入淡出）**：采用形态变形（Morphing）、缩放律动、旋转、图案形变、拓扑变换、结构重构、材质转化与空间镜头穿行，让观众感受到万物背后的同构规律。
3. **极简标语叙事**：每个场景仅设**一条主导标语（Dominant Slogan）**，排版即画面构图本身；绝不堆砌营销段落。参考母题包括：
   - *Discover the Patterns.*
   - *Look Beyond the Surface.*
   - *Beyond Interfaces. Into Interactions.*
   - *Connect What Has Never Been Connected.*
   - *Independent Minds. Interconnected Missions.*
   - *Intelligence Is Becoming Organizational.*
   - *Don't Just Use the Machine. Redesign It.*
   - *Ideas Deserve to Become Reality.*
   - *Just Dive into IT.*
   *(最终文案须依据后续提供的公司材料定稿。)*
4. **克制隐蔽的 Intro 导航**：不放置显眼常规顶栏；仅提供 CHORD AI Logo、Skip Intro、Explore/Menu、可选场景进度指示器；不强制看完即可进入主站；Intro 结尾自然过渡至主站导航；主站需提供**重播 Intro（Replay Intro）**入口。
5. **音乐与音频层**：
   - 节奏与情绪演进参考 **Tame Impala — "Let It Happen"**。
   - **版权红线**：严禁抓取或内嵌受版权保护的音频文件。
   - **工程要求**：构建可选音频接入层（支持载入合法授权音频资产）；必须由用户主动触发播放；提供清晰静音与音量控制；无音频时视觉叙事依然完整成立。

---

## 4. 主站视觉与顶栏规范要点

### 全局顶栏（Global Topbar）— 三段式平衡结构
- **左侧**：CHORD AI Logo / Wordmark（单行，简洁克制）。
- **中间**：`Research` · `Products` · `Organization` · `About`（清晰当前页状态、优雅悬停交互）。
- **右侧**：`Collaborate` 及相关主行动入口。
- **细节要求**：Sticky/Fixed 合理处理、考究的背景材质与微妙边界、克制高度、完善移动端响应式导航、所有非 Intro 页面保持严格一致的定位与结构。

### 排版、色彩与布局原则
- **排版**：高可读性、优雅的大尺度标题、清晰的层级对比、舒适行宽（65–75ch）、克制的字重与字距；避免过度装饰字效。
- **色彩与材质**：中性画布 + 强对比前景色 + 微妙分割线；强调色由后续提供的品牌参考推导，**严禁默认蓝紫 AI 渐变**；Organic Kinetic 图形仅在极少数关键位置作为克制点缀，绝不干扰阅读。
- **布局**：充裕留白、清晰内容宽度与区块边界、编辑化构图；**避免“万物皆卡片”与仪表盘化堆砌**。

---

## 5. 技术架构与性能要求

- **技术栈**：沿用现有 Next.js (App Router) + React 19 + TypeScript + Tailwind CSS v4 + `motion` + `lucide-react` 架构；按需引入渲染库（Canvas / WebGL / Three.js 仅在真正需要时使用，不做无意义炫技）。
- **建议模块化组件结构**：
  - Intro 层：`IntroLayout`、`IntroScene`、`SceneTransition`、`IntroNavigation`（及音频控制器）
  - 主站层：`MainLayout`、`GlobalTopbar`、`MobileNavigation`、`PageContainer`、`Section`、`Footer`
- **性能与无障碍基线**：
  - 流畅帧率、可控内存占用、场景资源按需加载、移动端良好性能。
  - 完整支持 `prefers-reduced-motion`、键盘导航、语义化 HTML、SEO 元数据、低端/无 WebGL 设备优雅降级。
  - 主站必须保持极度轻量和极速加载。

---

## 6. 内容治理与反模式清单（Quality Bar）

### 内容治理规则
1. 仔细审阅所有后续提供的公司参考文档。
2. 明确区分**已确立事实（Established Facts）**、**进行中项目（Current Projects）**、**未来抱负（Future Ambitions）**与**探索性构想（Exploratory Ideas）**。
3. 不可将探索性想法表述为已上线能力。
4. 信息缺失处使用明确可识别的占位标记或直接省略，绝不使用空洞营销废话或 Lorem Ipsum。

### 明确禁止的设计反模式（Anti-Patterns）
- ❌ 通用 AI 创业模板风、默认蓝紫渐变
- ❌ 过度毛玻璃（Glassmorphism）、无意义悬浮卡片、卡片套卡片
- ❌ 随机装饰粒子、过多圆角矩形、重复雷同的板块布局
- ❌ 过度设计的仪表盘、伪技术状态栏/假遥测数据/代码注释风标题
- ❌ 干扰阅读与导航的炫技动效

---

## 7. 开发优先级顺序

1. **Phase 1 — Foundation**：应用架构、多页路由、全局 Design Tokens（含 Anthropic Serif 字体体系）、`MainLayout`、`GlobalTopbar`、响应式导航。
2. **Phase 2 — Intro**：12 幕数据驱动场景架构、纯用户滚动推进引擎、拓扑转场、Anthropic Serif 标语排印、随幕语音朗读与可选音频混音层。
3. **Phase 3 — Main Pages**：基于公司参考资料构建 `/research`、`/products`、`/organization`、`/about`、`/collaborate`。
4. **Phase 4 — Refinement**：视觉质感、内容准确度、导航一致性、移动端体验、性能与无障碍全面精修。

---

## 8. 已确认修订决策记录（Decision Log）

| 决策项 | 确认方向 | 说明 |
| :--- | :--- | :--- |
| **Intro 幕数规模** | **多幕长卷（12 幕架构，可扩展）** | 覆盖陶砖、驻波、植物花园、有机枝脉、几何镶嵌、流形建筑、知识星图、多线程智体、组织涌现、硅基晶圆、光学折射与极简序厅 |
| **推进交互方式** | **用户滚动推进（Scroll-Driven）** | 原生滚轮/触控双向可控，配合每幕柔和阅读平台与右侧 12 幕刻度直达，不强行自动劫持 |
| **语音朗读** | **随幕语音朗读（Voiceover）** | 用户主动开启后随滚动进入每幕焦点区自动朗读；带防快滚防抖、平滑交叉打断与背景音自动闪避；支持录音 / 服务端 Gemini TTS / 本地兜底三层音源 |
| **核心字体** | **Anthropic Serif 风格体系** | 预留 `next/font/local` 挂载正版私有 `.woff2`；未提供私有文件前以开源可变光学衬线 `Source Serif 4`（+ `Noto Serif SC`）高还原落地 |
| **首页进入流与 Narrative 触发（ADR-01）** | **首屏 `"Discover the Patterns."` → 下滚进常规介绍页；点击才进 Narrative Onboarding** | 打开 `/` 首屏依然呈现 `"Discover the Patterns."`，此时用户 `scroll down` 直接进入 OpenAI / Claude.ai 风格的常规极简编辑介绍主页；只有用户主动点击叙事入口，才进入以 12 幕 Narrative 为主的沉浸式 Onboarding 阶段（详见 `05-homepage-flow-and-topbar-design.md`） |
| **全局顶栏导航结构** | **5 大一级栏目 + 23 个二级选项（OpenAI 式大字号双栏 Mega-Menu）** | 一级栏目升级为 `Research` · `Products` · `Developers` · `Enterprise` · `Company`，展开全宽极简双栏编辑式抽屉（详见 `05-homepage-flow-and-topbar-design.md`） |

