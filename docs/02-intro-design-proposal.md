# CHORD AI — Intro 页面创意与技术设计方案（v2.0 修订版）
## 主题：《共鸣拓扑 · Harmonic Morphogenesis》

> **核心艺术命题**：*Different worlds. Different materials. Underlying structural connections.*
> （不同世界，不同材质，共享同一套底层结构语法。）

### 本版核心修订要点（v2.0）
1. **扩展为 12 幕长卷叙事（Act 01 – Act 12）**：大幅丰富场景层次与材质转换，为每一个核心视觉意象与品牌命题留出独立呼吸空间，并采用数据驱动的场景注册表，支持后续随公司文档灵活增删幕数。
2. **纯用户滚动推进（Scroll-Driven Choreography）**：彻底以用户滚轮/触控板/手势滑动为主导，双向可逆、可任意悬停欣赏形态变换，不强行自动劫持视线。
3. **随幕语音朗读系统（Scroll-Triggered Voiceover Narration）**：用户主动开启声音后，滚动进入每一幕焦点区自动朗读标语；具备防快滚连发抖动、平滑交叉淡出、背景音乐自动闪避（Ducking）与三层语音源支持（工作室录音 / 服务端 Gemini TTS / 浏览器兜底）。
4. **Anthropic Serif 字体体系**：全面确立 **Anthropic Serif** 编辑衬线风格作为 Intro 标语与主站核心排印基因（工程上同时支持私有 `.woff2` 挂载与开源高还原可变光学衬线 `Source Serif 4` 立即落地）。

---

## 1. 总概念：从“CHORD（和弦 / 弦）”生长出的统一视觉宇宙

普通的品牌 Intro 往往是几段彼此割裂的背景轮播。为了回应 CHORD AI 的愿景，我们将 **“CHORD” 的三重含义** 转化为整个 12 幕长卷的唯一底层视觉语法：

1. **声学之弦（Harmonic Chord）**：多个独立频率同时振动，在共振中涌现出超越单个音符的和声——对应 **独立个体与多线程组织智能**。
2. **几何之弦（Geometric Chord）**：连接曲面上两个遥远点的线段——对应 **跨学科、跨界域的结构连接**。
3. **生命之索（Biological Notochord / Venation）**：自然界中支撑生长与信息输运的分支脉络——对应 **有机结构与计算系统的底层同构**。

### 统一数学母体：共振晶格场（The Resonance Lattice）
全部 12 幕**由同一套连续可变形的数学拓扑场实时驱动**（Voronoi 划分 × Chladni 驻波 × 斐波那契叶序 × 3D 分叉脉管 × 非周期镶嵌 × 耦合振子网络 × 硅基光刻干涉）。
- **绝不使用简单淡入淡出切图**：只随用户的滚动进度 `progress ∈ [0.0, 11.0]` 实时演进拓扑参数、镜头景深与物理材质着色器。
- **完整视觉链路**：
  > 釉面陶砖 → 声波驻波 → 叶序花园 → 立体枝脉 → 几何镶嵌 → 流形穹顶 → 知识星盘 → 多线程共鸣弦 → 组织相锁涌现 → 硅基光刻晶圆 → 棱镜拓扑收敛 → 极简白纸序厅（1px 基准线）

---

## 2. 12 幕滚动叙事分镜矩阵（致敬 *Let It Happen* 的情绪长弧）

总虚拟滚动长度约 `1900vh–2100vh`（每幕约 `150vh–180vh`），随用户滚动层层推进、情绪起承转合：

| 幕次 | 场景名 | 材质与视觉世界 | 与上一幕的结构转场机制 | 参考标语（待公司文档替换） | 语音朗读情绪与声场 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Act 01** | **静谧瓷阵**<br>Ceramic Tiles | 矿石白釉手工陶砖、窑变微纹、钴墨灰缝、晨光斜照 | 开场静候：随微幅滚动唤醒呼吸感，指针划过激起砖面微倾与釉光涟漪 | *Discover the Patterns.* | 低沉温润、平缓开篇；留白感强 |
| **Act 02** | **声波驻波**<br>Acoustic Cymatics | 釉面浮现细砂克拉尼驻波图样（Chladni Figures），谐振节点规律起伏 | **频率共振**：砖缝微震，刚性方格被隐形声波干涉出对称波节线 | *Listen to the Hidden Order.* | 轻柔克制、似在耳畔低语 |
| **Act 03** | **裂隙绽放**<br>Botanical Garden | 繁茂花萼、137.5° 斐波那契叶序螺旋、半透明花瓣与花粉微流（海克尔博物画质感） | **共形映射（Conformal Morph）**：正交网格扭转为黄金螺旋，冷硬陶釉软化为植物组织 | *Look Beyond the Surface.* | 温暖自然、微带生命舒展感；前景花瓣轻掠字缘 |
| **Act 04** | **脉络枝杈**<br>Organic Branching | 3D 纵深维管束、菌丝体与树冠分叉网络，半透明叶绿素流光 | **维度抬升（Z-Axis Extrusion）**：花瓣退去，叶脉脱离二维平面向镜头纵深生长为立体分叉树 | *Every System Begins as a Living Branch.* | 沉静克制，随镜头穿行枝干间隙 |
| **Act 05** | **几何镶嵌**<br>Geometric Tessellations | 精密 Girih / 彭罗斯非周期镶嵌、石膏与哑光黄铜切面 | **相位顿挫（3-Beat Harmonic Stutter · 致敬 *Let It Happen*）**：滚动至转场区触发三拍节奏剥离，褪去有机色彩锁定纯几何骨架 | *Beyond Interfaces. Into Interactions.* | 清晰利落、带有明确语义重音 |
| **Act 06** | **流形建筑**<br>Architectural Vaults | 埃舍尔式不可能空间、声学折纸拱廊、冷石灰岩与黑曜石光切面 | **折纸抬升与镜头穿行**：二维镶嵌沿折痕立体折叠成宏伟穹顶，滚动驱动镜头纵深穿越拱门 | *Structure Shapes Thought.* | 略带极克制的空间纵深质感 |
| **Act 07** | **知识星图**<br>Knowledge Networks | 精密天文星盘 × 科学引用星图，深矿墨底色、暖白精密轨道与刻度 | **骨架解离（Deconstruction）**：建筑石面隐去，黄铜肋骨化作横跨深空的测地线与知识星点 | *Connect What Has Never Been Connected.* | 理性清澈、富有智性穿透力 |
| **Act 08** | **多线程智体**<br>Agent Chords | 5–7 个独立自治环簇，跨群落以张紧“共鸣弦”相连，指针划过可拨弦起波 | **拓扑聚类与和弦张紧**：星图节点聚合成自治环簇，连线获得阻尼物理弹性，拨动即传波 | *Independent Minds. Interconnected Missions.* | 稳定坚定，两短句间留自然气口 |
| **Act 09** | **组织涌现**<br>Organizational Intelligence | 独立环簇保持自治同时进入相锁和声（Phase-Lock），涌现宏观多维共振环面 | **谐波同步扩张**：分散的脉冲汇流成宏大共振波形，视觉化“组织级智能”的诞生 | *Intelligence Is Becoming Organizational.* | 胸腔共鸣增强、推向思想高潮 |
| **Act 10** | **有机硅基**<br>Silicon Photolithography | 单晶硅深黑晶圆、类河道/叶脉流淌的铜金总线、物理薄膜衍射微光谱 | **宏微尺度翻转（Macro → Nano）**：镜头急速拉远倾斜，揭示浩瀚星云正精密蚀刻在纳米晶圆之上 | *Don't Just Use the Machine. Redesign It.* | 笃定有力、全篇情绪最高峰 |
| **Act 11** | **光学折射**<br>Prism Convergence | 晶圆总线汇聚入纯净光学棱镜，繁复拓扑折射还原为极简几何核心弦 | **拓扑收敛与降维**：复杂电路抽丝剥茧，还原为几条纯粹优雅的矢量弧线 | *Ideas Deserve to Become Reality.* | 张力释放、回归温暖与澄明 |
| **Act 12** | **极简序厅**<br>The Editorial Portal | 温润纸白画布（`#FAF9F6`）、极细 1px 建筑基准线、单根呼吸细弦与主站五入口 | **光幕洗白与字标落位**：深色洗白为极简编辑画纸，左上角 `CHORD AI` 字标精准对接主站 `GlobalTopbar` | *Just Dive into IT.* | 极轻柔收束，淡出静默交还主站 |

> **模块可扩展性**：上述 12 幕由统一的 `INTRO_ACTS` 声明式配置驱动（包含 `id`, `visualPreset`, `transitionType`, `slogan`, `voiceScript`, `themeTone`, `scrollWeight`）。后续公司文档到位后，增删或调整至 10 幕、12 幕或 14 幕均只需更新配置与对应着色器预设。

---

## 3. 用户滚动推进引擎（Scroll-Driven Choreography）

彻底放弃强行自动播放，打造**手感如丝绒般精准、完全由用户掌控**的滚动叙事体验：

1. **原生滚动轨道 + 弹簧阻尼插值**：
   - 使用语义化可滚动容器（总高约 `2000vh`）配合 `position: sticky` 全屏画布，确保浏览器原生滚动条、惯性触控板与移动端手势完全自然。
   - 通过弹簧平滑插值将原始 `scrollProgress` 转为渲染用 `smoothedProgress`，消除滚轮刻度阶梯感，同时支持**向前进化 / 向后倒带**任意停留。
2. **柔和阅读停留平台（Easing Plateau，拒绝粗暴 Scroll-Jacking）**：
   - 在每一幕 `localProgress ∈ [0.0, 1.0]` 内部采用 S 型非线性映射：
     - `[0.00 → 0.25]`：高速拓扑变形与材质演进（视觉冲击区）
     - `[0.25 → 0.72]`：画面放缓进入轻柔呼吸态，标语完整浮现、语音清晰读完（阅读聆听区）
     - `[0.72 → 1.00]`：结构开始解体/蓄力，衔接到下一幕变形
   - 用户永远不会被锁死滚轮，但只要以自然速度滑动，画面就会恰到好处地停留在每一幕最美构图与朗读窗口内。
3. **12 幕极简导航与直达控制（IntroNavigation）**：
   - **左上角**：`CHORD AI` 纯文字字标（随幕次明暗自动平滑切换浅/深前景色）。
   - **右上角**：`Skip Intro`（直达 Act 12 序厅或主站）+ `Menu`（展开全屏极简导航直达 `Research` / `Products` / `Organization` / `About` / `Collaborate`）。
   - **右侧边缘（桌面端）**：12 根极细垂直刻度线（无胶囊、无多余装饰），当前幕刻度线微幅加长并展示 `tabular-nums` 序数（如 `04 / 12`），支持点击平滑滚动直达任意一幕。
   - **右下角（声音与语音控制区）**：紧凑的音频/语音开关（`Voice & Sound` 开关 + 静音/音量调节 + 当前朗读状态极细声波动画）。
   - **键盘支持**：`ArrowDown` / `PageDown` / `Space` 平滑滚至下一幕，`ArrowUp` / `PageUp` 返回上一幕。

---

## 4. 随幕语音朗读与声场混音架构（Voiceover & Audio Engine）

为了让标语不仅“被看见”，更在恰当的瞬间“被听见”，设计独立的双轨音频引擎 `IntroAudioMixer`（人声轨 Voice Track + 可选背景音乐轨 Music Track）：

### 4.1 滚动触发与防抖策略（核心体验保障）
1. **显式用户授权**：严禁未经交互强行出声。在 Act 01 首屏下方设置克制的文字式引导（如 `Enable Voice Narration` / `Scroll silently`），同时右下角随时可一键开启或关闭语音。
2. **驻留防抖（Anti-Spam Dwell Gate）**：
   - 仅当滚动落入某幕焦点窗口 `localProgress ∈ [0.22, 0.75]` 且驻留满 `220ms` 后才触发朗读。
   - 若用户快速猛滚连跨多幕，中间被掠过的幕**不会触发朗读**，绝不出现人声堆叠、串台或鬼畜连读。
3. **平滑交叉打断（Graceful Cross-Fade Interrupt）**：
   - 若上一幕尚未念完用户就滚动进入下一幕，当前人声在 `240ms` 内线性淡出（Gain Ramp to 0），随即无缝开始新一幕朗读。
4. **背景音乐自动闪避（Cinema Audio Ducking）**：
   - 若同时挂载了合法授权的背景配乐，每当人声轨开始播报时，配乐音量在 `300ms` 内自动压低约 `-8dB`，人声结束后 `450ms` 内缓缓恢复原响度。
5. **静音完全可用**：静音状态下视觉叙事、排版节奏与交互动效 100% 独立成立。

### 4.2 三层语音源管线（从开箱可用到工作室精修无缝升级）
1. **Tier 1 — 预录制工作室配音（最高优先）**：
   - 支持直接读取 `/public/audio/voice/act-01.mp3` … `act-12.mp3`（如团队未来录制专属真人配音，放入即可自动接管）。
2. **Tier 2 — 服务端 AI 工作室级语音合成（默认高质量方案）**：
   - 通过 Next.js 服务端 API Route（`/api/intro/voice`）调用 `@google/genai` 的 **`gemini-3.8-flash-tts`** 模型，定制统一克制的纪录片哲学旁白声线（低沉、温润、语速沉稳、带自然句间气口）。
   - 前端实现 **滑动窗口预加载（Pre-fetch Act `N` & `N+1`）** 并缓存为 Web Audio `AudioBuffer`，确保滚动到位时零延迟即时发声，且往返滚动不重复请求。
3. **Tier 3 — 浏览器本地语音兜底**：
   - 若处于离线或无 API 环境，优雅降级至浏览器 `window.speechSynthesis`（优先挑选自然度最高的神经语音），并可随时静默关闭。

---

## 5. 字体系统：Anthropic Serif 编辑排印体系

根据修订要求，全站（Intro 大尺度标语 + 主站编辑正文与标题）统一确立 **Anthropic Serif** 美学基因——温暖、锋利、富有人文厚度与现代研究机构的克制权威感。

### 5.1 字体工程落地方案（双轨兼容、零版权风险）
- **主字体令牌**：`--font-editorial-serif`
  - **轨道 A（私有字体直连插槽）**：使用 Next.js `next/font/local` 预留 `/public/fonts/anthropic-serif/` 加载配置。若 CHORD AI 拥有合法授权的 `Anthropic Serif`（或同源 `Copernicus` / `Tiempos Text`）`.woff2` 字体文件，放入该目录即可全站一键切换。
  - **轨道 B（立即可用的高还原开源替代方案）**：因 `Anthropic Serif` 为 Anthropic 专有定制字体、无公开免费商用 CDN，在私有字体文件就位前，默认加载 Google Fonts 可变光学衬线 **`Source Serif 4`（Variable Font, `opsz: 8..60`, weights `300/400/500/600`）**——其在人文比例、x-height、笔画对比度与大字号锋利收尾上与 Anthropic Serif 气质最为接近；若使用中文文案，搭配 **`Noto Serif SC`** 无缝回退。
- **辅助功能字体（严格遵守 2+1 字体法则）**：
  - **UI 控件与极简导航**：`DM Sans`（清晰、克制，服务于 `GlobalTopbar`、`IntroNavigation` 按钮与表单）。
  - **幕次编号、研究索引与技术数据**：`IBM Plex Mono`（配合 `font-variant-numeric: tabular-nums`）。

### 5.2 Intro 与主站的 Anthropic Serif 排印调校
| 场景 | 字号规模 | 字重与字距 | 光学与排印特征 |
| :--- | :--- | :--- | :--- |
| **Intro 标语（Act 01–11）** | `clamp(2.5rem, 5.5vw, 5.25rem)` | `400 Regular`（暗底增微字距 `+0.01em` 补偿，亮底 `-0.02em`） | `text-wrap: balance` 杜绝孤字；高行高收敛（`1.08–1.15`）；随滚动 `opacity` + `translate3d` + 微妙景深显现 |
| **序厅收束（Act 12）** | `clamp(2rem, 3.8vw, 3.5rem)` | `400 Regular`，`-0.02em` | 在温润纸白 `#FAF9F6` 上展现纯粹的书刊封面气质 |
| **主站大标题与编辑长文** | 标题 `clamp(2rem, 3.2vw, 3rem)`；正文 `16px–17px`（`1.65` 行高） | 标题 `400/500`，正文 `400` | 65–72ch 舒适阅读行宽，复现 Claude.ai 级别的静谧阅读体验 |

---

## 6. 工程渲染架构、性能与无障碍保障

针对 **12 幕长卷 + 实时拓扑形变 + 音频/语音混音** 的高复杂度场景，采用高性能解耦架构：

```text
┌────────────────────────────────────────────────────────────────┐
│ Layer 2: Semantic Editorial DOM (HTML5 + Motion)               │
│   · Anthropic Serif 标语、ARIA 章节地标、12 幕刻度尺与语音开关  │
│   · 仅操作 compositor 属性（transform / opacity / clip-path）   │
├────────────────────────────────────────────────────────────────┤
│ Layer 1: High-DPI 2D Topological & Chord Canvas                │
│   · 精确渲染 Chladni 线条、3D 枝脉、星盘刻度与可拨动物理共鸣弦  │
│   · Retina 屏幕保持 1px 极致锐利                                │
├────────────────────────────────────────────────────────────────┤
│ Layer 0: Unified WebGL2 Shader Pipeline                        │
│   · 单次挂载全屏画布，按需激活当前幕 N 与相邻幕 N±1 着色分支    │
│   · 零场景销毁重建，内存占用恒定，杜绝 12 幕滚动卡顿            │
└────────────────────────────────────────────────────────────────┘
```

### 关键工程指标
1. **零高频 React 重渲染**：滚动插值、WebGL uniform 更新与 2D 物理弦计算全部运行在 `useRef` 驱动的渲染引擎内；仅当 `activeAct` 跨幕变化或朗读状态改变时触发轻量化 React 状态更新。
2. **相邻双幕惰性求值**：虽有 12 幕，但任意时刻着色器仅混合计算 `floor(progress)` 与 `ceil(progress)` 两幕的材质与几何，保持与 2 幕相当的 GPU/CPU 开销。
3. **软件 WebGL / 移动端自适应**：自动检测 `isSoftwareGl` 与设备性能，动态调整 DPR 上限与细分密度；不支持 WebGL 时无缝退化至纯 2D Canvas 拓扑版；标签页不可见时自动暂停渲染与音频。
4. **无障碍与 `prefers-reduced-motion`**：减弱动态模式下，关闭旋转、顿挫与景深缩放，转为干净的 12 幕编辑画板滚动阅读，语音朗读与键盘导航全部保持可用。
5. **主站重播与直达**：主站页脚与菜单保留 `Replay Intro`（`/?replay=1`）；支持 `?autostart=1` 直接进入主站入口。
