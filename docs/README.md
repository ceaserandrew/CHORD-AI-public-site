# CHORD AI Website — Project Documentation

本文件夹保存 CHORD AI 官方网站的设计规范摘要、Intro 创意与工程设计方案，以及后续公司资料接入清单，作为整个多阶段开发周期的唯一事实参考（Single Source of Truth）。

## 文档索引

| 文件 | 用途 | 适用阶段 |
| :--- | :--- | :--- |
| [`01-project-spec-summary.md`](./01-project-spec-summary.md) | 初始构建规范（Prompt & Specification）核心要点提炼：双视觉体系、信息架构、组件规划、内容红线与开发阶段 | 全阶段（Phase 1 – Phase 4） |
| [`02-intro-design-proposal.md`](./02-intro-design-proposal.md) | Intro 页面（`/`）总概念与 v2.0 修订方案：《共鸣拓扑 · Harmonic Morphogenesis》 | Phase 2 方向对齐 |
| [`04-phase2-intro-detailed-design.md`](./04-phase2-intro-detailed-design.md) | **Phase 2 详细设计文档**：12 幕电影级分镜圣经、统一数学算子、滚动手感引擎、声画共振 TTS 混音与三层混合渲染架构 | Phase 2（编码实现唯一蓝图） |
| [`05-homepage-flow-and-topbar-design.md`](./05-homepage-flow-and-topbar-design.md) | **首页进入流架构决策（ADR-01）与 Topbar 导航设计文档**：首屏下滚进常规主页 / 点击进 Narrative Onboarding 规则，以及 5 大一级栏目 × 23 个二级项的极简双栏 Mega-Menu 视觉与交互规范 | Phase 3（主站与顶栏实现蓝图） |
| [`03-brand-and-content-intake.md`](./03-brand-and-content-intake.md) | 公司资料、品牌视觉与音频素材接入清单（严格遵守“零虚构”原则） | Phase 1 – Phase 3 内容填充 |

## 开发阶段总览

1. **Phase 0（当前）**：确定 Intro 设计方案、建立项目文档与规范基线。
2. **Phase 1 — Foundation**：搭建 Next.js 多页面路由、全局 Design Tokens、`MainLayout`、`GlobalTopbar` 与响应式导航。
3. **Phase 2 — Intro**：实现 Organic Kinetic Systems 核心渲染引擎、六幕拓扑转场、标语排印编排、极简导航与可选音频层。
4. **Phase 3 — Main Pages**：基于公司正式文档实现 `/research`、`/products`、`/organization`、`/about`、`/collaborate`。
5. **Phase 4 — Refinement**：视觉一致性、内容准确性、移动端适配、性能与无障碍全面审查与打磨。
