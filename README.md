<div align="center">

# PolyUI

**一套设计令牌，多个前端框架。基于 shadcn 理念的跨框架 UI 库。**

React · Vue · Svelte · Solid ＋ 元框架 Next · Nuxt · SvelteKit · SolidStart（一等公民，SSR / RSC 友好）

TailwindCSS v4 ｜ TypeScript ｜ pnpm monorepo

> ⚠️ `PolyUI` 为占位代号，发布前请确认 npm / GitHub 名称未被占用后替换全局命名。

</div>

---

## 这是什么

PolyUI 不是又一个"React 组件库"，而是一套**跨框架的设计系统**。它把传统 UI 库里"样式"和"逻辑"两件强耦合的事拆开：

- **样式 / 设计令牌层** —— 用 CSS 变量 + TailwindCSS v4 描述，**100% 跨框架共享**，可被用户的 `token.css` 完全覆盖。
- **组件逻辑层** —— 每个框架用各自最成熟的 headless 原语实现，但对外暴露**一致的 props / 行为契约**。

换句话说：你在 React 里写 `<Button variant="outline" size="lg">`，在 Vue / Svelte / Solid 里写法、外观、可访问性行为**完全一致**，因为它们共用同一套 variants 配方和同一套令牌。

### 为什么这么设计

直接把 shadcn 移植到所有框架是不现实的——shadcn 起初只基于 Radix UI（React 专属）。社区里 Vue 有 `shadcn-vue`（基于 Reka UI）、Svelte 有 `shadcn-svelte`（基于 Bits UI）、Solid 有 `shadcn-solid`（基于 Kobalte），它们各自为政、令牌不互通、升级各管各的。

> React 侧 PolyUI 选 **Base UI**（`@base-ui/react`，MUI/Radix/Floating UI 团队出品，2025-12 发布 v1.0）而非 Radix。原因：Radix 被 WorkOS 收购后部分组件维护变慢，Base UI 现在是更活跃的原语层，且 **shadcn 官方已把 Base UI 列为可选 primitive**；它的「具名 slots + 以 `data-[state]` 暴露状态」模型与 Tailwind 工具类天然契合，内置 Floating UI 定位，还自带 Combobox / Autocomplete / 多选等 Radix 长期缺的组件。

PolyUI 的目标是把"分裂的四套"重新收敛到**一个真相来源（single source of truth）**：令牌一套、Tailwind preset 一套、variants 配方一套，框架适配层尽量薄。

---

## 核心特性

| 特性                       | 说明                                                         |
| -------------------------- | ------------------------------------------------------------ |
| 🎨 **令牌驱动主题**        | 所有颜色 / 圆角 / 间距 / 阴影都是 CSS 变量，换肤无需重新构建 |
| 📄 **`token.css` 覆盖**    | 用户提供一个文件即可覆盖全部设计令牌，三级渐进式定制         |
| 🧩 **跨框架一致 API**      | 同一套 props 契约，React/Vue/Svelte/Solid 写法对齐           |
| ⚡ **TailwindCSS v4**      | CSS-first 配置（`@theme`），原生 CSS 变量，构建更快          |
| 🚀 **高级通用组件**        | 优先封装自带多框架适配器的 headless 引擎（详见下文）         |
| 🛠️ **CLI + Registry**      | 类 shadcn 的 `polyui add <component>`，可自托管在 Vercel     |
| 📦 **pnpm + Turborepo**    | Monorepo + 远程缓存，Vercel 一等公民支持                     |
| 🔒 **完全可逃逸（eject）** | 不满意？把组件源码 copy 进你的项目，拥有完全控制权           |

---

## 设计哲学与架构

PolyUI 采用**三层分离**模型。理解这三层，就理解了整个库。

```
┌─────────────────────────────────────────────────────────┐
│  Layer 3 · 框架适配层 (Adapters)                          │
│  @polyui/react   @polyui/vue   @polyui/svelte   @polyui/solid │
│  · 各自用 Base UI / Reka / Bits / Kobalte 实现交互与 a11y │
│  · 但 props 命名、slot、行为契约统一                       │
│  · 仅负责"把令牌和 variants 渲染成 DOM"                    │
└───────────────────────────┬─────────────────────────────┘
                            │ 依赖
┌───────────────────────────▼─────────────────────────────┐
│  Layer 2 · 配方层 (Recipes) — 框架无关的纯 JS             │
│  @polyui/core                                            │
│  · tailwind-variants (tv) 定义每个组件的 class 组合       │
│  · buttonVariants({ variant, size }) → 返回 class 字符串  │
│  · 共享 TypeScript 类型、工具函数 (cn)、Standard Schema   │
└───────────────────────────┬─────────────────────────────┘
                            │ 引用
┌───────────────────────────▼─────────────────────────────┐
│  Layer 1 · 令牌层 (Tokens) — 纯 CSS / 配置                │
│  @polyui/tokens  +  @polyui/tailwind (preset)            │
│  · tokens.css：--background / --primary / --radius ...    │
│  · Tailwind v4 preset：把语义令牌映射成工具类             │
│  · 这一层就是用户的 token.css 要覆盖的目标                 │
└─────────────────────────────────────────────────────────┘
```

**关键洞察**：`tailwind-variants` / `cva` 是纯函数，输入 props、输出 className 字符串，**在任何框架里都能跑**。所以"哪个 variant 对应哪些 class"这件事可以只写一次放在 `@polyui/core`，四个框架包都 import 它。框架包只剩下"怎么把这个字符串绑到 DOM 上 + 怎么处理交互逻辑"这点差异。

---

## Monorepo 结构

```
polyui/
├── packages/
│   ├── tokens/            # 设计令牌：tokens.css、dark.css、各主题预设
│   ├── tailwind/          # TailwindCSS v4 preset（@theme 映射）
│   ├── core/              # 框架无关：variants(tv)、cn()、类型、schema
│   ├── react/             # React 组件（Base UI）→ 同时服务 Next.js
│   ├── vue/               # Vue 组件（Reka UI）→ 同时服务 Nuxt
│   ├── svelte/            # Svelte 组件（Bits UI / Melt）→ 同时服务 SvelteKit
│   ├── solid/             # Solid 组件（Kobalte / Corvu）→ 同时服务 SolidStart
│   └── cli/               # polyui CLI + registry 生成器
├── integrations/          # 元框架专属集成（可选，提升 DX）
│   ├── nuxt/              # @polyui/nuxt —— Nuxt Module（自动注入 CSS / 组件）
│   ├── next/              # @polyui/next —— RSC 边界辅助、字体/CSS 预设
│   ├── sveltekit/         # @polyui/sveltekit —— SSR 安全封装、hooks 预设
│   └── solidstart/        # @polyui/solid-start —— SSR 入口预设
├── apps/
│   ├── docs/              # 文档站（Next.js + Fumadocs，部署到 Vercel）
│   ├── registry/          # 组件 registry（静态 JSON，可同站托管）
│   └── playground/        # 多框架联调沙盒（含 4 个元框架最小工程）
├── shared/
│   ├── tsconfig/          # 共享 tsconfig
│   ├── tsup/              # 共享打包配置
│   └── oxc/               # oxlint + oxfmt 共享配置（lint + format）
├── pnpm-workspace.yaml
├── .oxlintrc.json
├── .oxfmtrc.json
└── package.json
```

---

## 技术栈

| 类别          | 选型                          | 理由                                                                                                                                                           |
| ------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 语言          | TypeScript **6.x**            | 2026-03 发布；`strict` 默认开、ESM 默认、砍掉 ES5/AMD/UMD 等历史包袱，是通往 Go 版 TS7 的桥梁，适合新仓库一步到位                                              |
| 样式          | TailwindCSS **v4**            | CSS-first、`@theme`、原生 CSS 变量、更快                                                                                                                       |
| 包管理        | pnpm workspace                | monorepo 标配，硬链接省空间                                                                                                                                    |
| 构建编排      | Turborepo                     | 增量构建 + 远程缓存，Vercel 原生支持                                                                                                                           |
| 组件打包      | tsup / unbuild                | 多入口、ESM 优先、生成 `.d.ts`                                                                                                                                 |
| 变体系统      | tailwind-variants             | 纯函数、跨框架、支持 slots / 组合                                                                                                                              |
| 校验          | Standard Schema (Zod/Valibot) | 表单校验跨框架复用                                                                                                                                             |
| 版本发布      | Changesets                    | 自动 changelog + 多包版本管理                                                                                                                                  |
| Lint / Format | **OXC**（oxlint + oxfmt）     | 一套 Rust 工具链搞定 lint + format。oxlint 已稳定 1.x；oxfmt 兼容 Prettier、约 30× 快、还能排序 import 与 Tailwind 类，免去 ESLint/Prettier 一堆插件与规则冲突 |
| 文档站        | Next.js + Fumadocs            | MDX、组件实时预览、Vercel 部署                                                                                                                                 |

> 各框架 headless 底座：**React → Base UI**（`@base-ui/react`）、**Vue → Reka UI**、**Svelte → Bits UI / Melt UI**、**Solid → Kobalte / Corvu**。
> oxfmt 当前仍为 0.x（迭代很快、已广泛使用）；若团队要 100% 稳定可暂以 Prettier 兜底格式化，lint 走 oxlint。

---

## 主题与样式覆盖（`token.css`）

这是 PolyUI 最核心的能力。一共提供**三级定制**，从零成本到完全控制。

### 等级 1 · 覆盖令牌（运行时，零构建）

PolyUI 所有视觉属性都是 CSS 变量。默认令牌定义在 `@polyui/tokens` 的 `tokens.css` 里（采用 shadcn 的 Tailwind v4 写法）：

```css
/* @polyui/tokens/tokens.css —— 库内置默认值 */
@import "tailwindcss";
@custom-variant dark (&:is(.dark *));

:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --border: oklch(0.922 0 0);
  --radius: 0.625rem;
  /* ...完整令牌见 packages/tokens */
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  /* ...暗色覆盖 */
}

/* 把语义令牌映射成 Tailwind 工具类，bg-primary → var(--primary) */
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --radius-lg: var(--radius);
  /* ... */
}
```

用户只需在**自己的入口 CSS 中，在导入库令牌之后**放一个 `token.css` 重定义变量即可，CSS 层叠会自动接管，**所有组件实时变样、无需重新构建**：

```css
/* 你的项目 · app.css */
@import "@polyui/tokens"; /* 1. 先引入库默认令牌 */
@import "./token.css"; /* 2. 再引入你的覆盖，后者胜出 */
```

```css
/* 你的项目 · token.css —— 只写要改的 */
:root {
  --primary: oklch(0.55 0.22 264); /* 改主色为紫 */
  --radius: 1rem; /* 改圆角 */
  --font-sans: "Inter", system-ui;
}
.dark {
  --primary: oklch(0.62 0.2 264);
}
```

### 等级 2 · 扩展 Tailwind preset（构建时）

需要新增工具类、断点、自定义阴影等更深定制时，引入 PolyUI 的 preset 再按需扩展：

```css
/* 你的项目 · app.css */
@import "tailwindcss";
@import "@polyui/tailwind/preset";

@theme {
  --color-brand: oklch(0.7 0.15 200); /* 新增品牌色工具类 bg-brand */
  --breakpoint-3xl: 120rem;
}
```

### 等级 3 · 逃逸（Eject，完全控制）

用 CLI 把组件源码直接复制进你的项目，从此组件归你所有，想怎么改怎么改——这正是 shadcn 的"非依赖式"哲学：

```bash
pnpm dlx polyui add button --eject
# 组件源码落到 src/components/ui/button.tsx，不再随库升级，完全可控
```

### 配置文件 `polyui.config.ts`

CLI 通过项目根的配置文件知道你的框架、令牌位置、组件输出目录：

```ts
// polyui.config.ts
import { defineConfig } from "@polyui/cli"

export default defineConfig({
  // 基础框架或元框架皆可：
  // react | next | vue | nuxt | svelte | sveltekit | solid | solidstart
  framework: "next",
  style: "default", // 内置主题预设
  tokens: "./src/styles/token.css",
  components: "./src/components/ui",
  aliases: { ui: "@/components/ui", utils: "@/lib/utils" },
  tailwind: { css: "./src/styles/app.css" },
  rsc: true, // Next.js App Router：自动给交互组件加 "use client"
})
```

---

## 支持的框架与元框架

PolyUI 的四个基础包同时服务各自的元框架——元框架不是"勉强能跑",而是**一等公民**。

| 基础框架 | 包               | 底层原语        | 元框架                            | 元框架专属说明                                                              |
| -------- | ---------------- | --------------- | --------------------------------- | --------------------------------------------------------------------------- |
| React    | `@polyui/react`  | Base UI         | **Next.js**（App Router / Pages） | 交互组件自动加 `"use client"`；纯展示组件保持 RSC；CSS 放 `app/globals.css` |
| Vue 3    | `@polyui/vue`    | Reka UI         | **Nuxt**                          | 提供 `@polyui/nuxt` Module，自动注入令牌 CSS + 组件按需导入                 |
| Svelte 5 | `@polyui/svelte` | Bits UI / Melt  | **SvelteKit**                     | SSR 安全（无 `window` 直接访问）；CSS 放 `src/app.css`                      |
| Solid    | `@polyui/solid`  | Kobalte / Corvu | **SolidStart**                    | SSR 入口预设；isomorphic 渲染安全                                           |

### 为什么元框架"天然友好"

设计令牌是**纯 CSS 变量**，在服务端渲染时就已经写进 HTML 的 `:root`，**没有任何客户端 JS 注入主题**。这带来两个直接好处：

- **零 FOUC（无样式闪烁）** —— 首屏 HTML 自带正确令牌，不会先白后变。
- **暗色模式 SSR 安全** —— `.dark` 类由服务端/脚本在 `<html>` 上提前设置，水合（hydration）不会错配。

唯一的框架差异在交互逻辑层：

- **Next.js App Router（RSC）** —— `Dialog`、`Dropdown` 这类带状态/事件的组件需要 `"use client"`，CLI 会自动加；`Card`、`Badge` 等纯展示组件保持 Server Component，零客户端 JS。
- **Nuxt** —— 装上 `@polyui/nuxt` 后，令牌 CSS 自动注入、组件自动按需引入，无需手动 import。
- **SvelteKit / SolidStart** —— 直接用基础包；CLI init 会写好 SSR 安全的全局 CSS 入口。

### 各元框架初始化

```bash
pnpm dlx polyui init --framework next        # Next.js (App Router)
pnpm dlx polyui init --framework nuxt        # Nuxt (+ @polyui/nuxt module)
pnpm dlx polyui init --framework sveltekit   # SvelteKit
pnpm dlx polyui init --framework solidstart  # SolidStart
```

---

## 组件清单

### 基础组件（覆盖 shadcn 全集）

Button、Input、Textarea、Select、Checkbox、Radio、Switch、Slider、Label、Badge、Avatar、Card、Separator、Dialog、Drawer、Sheet、Popover、Tooltip、Dropdown Menu、Context Menu、Tabs、Accordion、Alert、Toast/Sonner、Progress、Skeleton、Pagination、Breadcrumb、Table（基础）…

### 高级 / 通用组件（重点）

高级组件最难"通用"，因为各框架交互逻辑差异大。PolyUI 的策略是：**优先封装那些底层引擎本身就框架无关、且官方提供多框架适配器的库**——这样逻辑只需薄封装，样式 100% 共享。

| 组件                             | 底层引擎                           | 为何能通用                                         |
| -------------------------------- | ---------------------------------- | -------------------------------------------------- |
| **Data Table**                   | TanStack Table                     | 核心框架无关，官方有 React/Vue/Svelte/Solid 适配器 |
| **Virtual List**                 | TanStack Virtual                   | 同上，四框架适配器齐全                             |
| **Carousel**                     | Embla Carousel                     | 框架无关核心 + 各框架薄封装                        |
| **Rich Text Editor**             | Tiptap / ProseMirror               | ProseMirror 框架无关，Tiptap 提供多框架绑定        |
| **Combobox / Command**           | 各框架 headless + 共享 variants    | 行为契约统一                                       |
| **Date / Range Picker**          | 共享日期逻辑 + 框架渲染            | 日期计算抽到 core                                  |
| **Form**                         | Standard Schema (Zod/Valibot)      | 校验 schema 跨框架复用，渲染分框架                 |
| **Charts**                       | 分框架（Recharts / LayerChart 等） | 仅样式令牌共享，引擎按框架最优选                   |
| **File Dropzone / Upload**       | 共享逻辑 + 框架事件                | —                                                  |
| **Tree View / Kanban / Stepper** | headless 状态机 + 共享样式         | —                                                  |

> 诚实地说：少数高级组件（如 Charts）受限于生态，无法做到引擎层统一，只能保证**令牌和视觉一致**、各框架内部用最合适的实现。详见 [现实约束](#现实约束与已知权衡)。

---

## 快速开始

```bash
# Next.js (App Router)
pnpm dlx polyui init --framework next
pnpm dlx polyui add button card dialog

# Nuxt
pnpm dlx polyui init --framework nuxt
pnpm dlx polyui add button card dialog
```

`init` 会：写入 `polyui.config.ts`、把令牌注入到对应元框架的全局 CSS（Next → `app/globals.css`、Nuxt → `assets/css/app.css`、SvelteKit → `src/app.css`、SolidStart → `src/app.css`）、配置 Tailwind v4、装好对应框架/元框架的 peer 依赖（Nuxt 会额外装 `@polyui/nuxt` module）。

---

## 使用示例

同一组 props，四个框架写法对齐：

```tsx
// React
import { Button } from "@polyui/react"
;<Button variant="outline" size="lg" onClick={save}>
  保存
</Button>
```

```vue
<!-- Vue -->
<script setup>
import { Button } from "@polyui/vue"
</script>
<template>
  <Button variant="outline" size="lg" @click="save">保存</Button>
</template>
```

```svelte
<!-- Svelte -->
<script>import { Button } from "@polyui/svelte";</script>
<Button variant="outline" size="lg" onclick={save}>保存</Button>
```

```tsx
// Solid
import { Button } from "@polyui/solid"
;<Button variant="outline" size="lg" onClick={save}>
  保存
</Button>
```

---

## CLI 与 Registry

PolyUI 沿用 shadcn 的 **registry** 思路：组件不是 npm 黑盒，而是一份可被 CLI 拉取并复制到本地的 JSON 描述。

```bash
polyui init                  # 初始化项目配置与令牌
polyui add <component>       # 添加组件（按 config 里的 framework）
polyui add <c> --eject       # 复制源码，脱离升级
polyui diff <component>      # 对比本地与最新版差异
polyui registry build        # 从 packages/* 生成 registry JSON
```

Registry 就是一堆静态 JSON 文件，**可以和文档站一起托管在 Vercel**（`apps/registry`），团队也可自建私有 registry 指向内部组件。

---

## 部署（Vercel）

**可以，而且非常顺。** 需要区分两件事：

- **npm 包**（`packages/*`）→ 通过 Changesets 发布到 npm registry，不"部署"。
- **文档站 + Registry**（`apps/docs`、`apps/registry`）→ 部署到 Vercel。

Vercel 对 **Turborepo monorepo 是一等公民支持**：

```
Vercel 项目设置
├── Root Directory:  apps/docs
├── Build Command:   turbo run build --filter=docs
├── Install Command: pnpm install
└── 自动开启 Turborepo Remote Cache（团队加速构建）
```

部署步骤：连接 GitHub 仓库 → Vercel 自动识别 Turborepo → 指定 `apps/docs` 为根目录 → 完成。Registry 站点同理（或作为 docs 的静态路由一起出）。

```bash
# 发布 npm 包（与 Vercel 部署互不影响）
pnpm changeset            # 记录变更
pnpm changeset version    # 升版本 + 生成 changelog
pnpm changeset publish    # 发布到 npm
```

---

## 本地开发

```bash
git clone <repo> && cd polyui
pnpm install
pnpm dev          # turbo 并行启动所有包的 watch + docs 站
pnpm build        # 全量构建
pnpm test         # Vitest（core 配方、令牌快照、组件冒烟测试）
pnpm lint         # oxlint 检查
pnpm format       # oxfmt 格式化（--check 用于 CI）
pnpm changeset    # 记录一次变更
```

开发约定：

- 新组件**先在 `@polyui/core` 写 variants 配方**，再各框架包做适配，保证四端一致。
- 令牌只在 `@polyui/tokens` 维护，禁止在框架包里写死颜色。
- 文档站 / 组件展示页遵循团队 UI 质量基线（impeccable-taste / baseline-ui / ui-ux-pro-max 设计准则），追求"开箱即看起来专业"。

---

## 当前完成状态

### ✅ 已完成

#### Monorepo 基础设施

- `turbo.json` — build / dev / test / typecheck 四个任务，支持 Turborepo 远程缓存
- `pnpm-workspace.yaml` — packages / integrations / apps / shared 全纳入工作区
- `shared/tsconfig/` — base / library / react / vue / svelte / solid 共享配置
- `shared/tsup/` — baseConfig / reactConfig / vueConfig / svelteConfig / solidConfig

#### `@polyui/tokens`

- `tokens.css` — 完整语义令牌（background / foreground / primary / border / radius 等），OKLCH + 暗色覆盖
- `themes/amber.css` · `blue.css` · `green.css` · `violet.css` — 四套预设主题

#### `@polyui/tailwind`

- `preset.css` — `@theme inline` 映射全部语义令牌到 Tailwind 工具类
- `animations.css` — keyframes 库（fade-in / slide-up / spin 等）

#### `@polyui/core`

- `cn.ts` — `clsx` + `tailwind-merge` 工具函数
- `variants.ts` — `tailwind-variants` (`tv`) 重导出
- `types.ts` · `utils.ts` — 共享 TypeScript 类型与工具
- `component-variants.ts` — **21 个组件 variants 配方**：buttonVariants · badgeVariants · inputVariants · textareaVariants · labelVariants · cardVariants · alertVariants · avatarVariants · progressVariants · separatorVariants · skeletonVariants · tabsVariants · accordionVariants · dialogVariants · selectVariants · checkboxVariants · switchVariants · tooltipVariants · popoverVariants · sheetVariants · sliderVariants

#### `@polyui/react` — 19 个组件

alert · avatar · badge · button · card · checkbox · dialog · input · label · popover · progress · separator · skeleton · slider · switch · tabs · textarea · tooltip · index

#### `@polyui/vue` — 20 个组件（文件）

alert · avatar · badge · button · card + CardContent / CardHeader / CardTitle · dialog + DialogContent · input · label · progress · separator · skeleton · tabs + TabsList / TabsTrigger / TabsContent

#### `@polyui/svelte` — 14 个组件（文件）

badge · button · card · dialog + DialogContent · input · label · progress · separator · skeleton · tabs + TabsList / TabsTrigger

#### `@polyui/solid` — 10 个组件（文件）

badge · button · card · dialog · input · label · separator · skeleton · tabs

#### `@polyui/cli`

- `init` — 写入 `polyui.config.ts`、注入令牌 CSS、配置 Tailwind v4
- `add` — 按 config 框架从 registry 拉取组件
- `diff` — 对比本地与最新版差异

#### integrations（元框架专属集成）

- `@polyui/next` — `provider.tsx` · `fonts.ts` · `index.ts`（RSC 边界辅助 + 字体预设）
- `@polyui/nuxt` — `module.ts`（Nuxt Module，自动注入令牌 CSS + 按需组件）
- `@polyui/sveltekit` — `index.ts`（SSR 安全封装）
- `@polyui/solidstart` — `index.ts`（SSR 入口预设）

#### `apps/docs` — 文档站（Next.js App Router）

- **完整的双语路由**：`/zh` · `/en`，中间件自动按 cookie / Accept-Language 重定向，`html[lang]` 随路由变更
- **7 个首页 section**：Hero · Problem · Architecture · Playground · Code · Gallery · Honest · Install · Footer，全部 i18n 化
- **交互式 Hero**：四框架 tab 切换（React / Vue / Svelte / Solid）+ 登录卡实时预览 + 主题控件（预设色盘 · HUE 滑块 · 圆角滑块 · Dark/Light toggle）
- **LangSwitcher**：地球仪下拉，写 cookie + `router.push`，客户端切换无刷新
- **MASTER.md 对齐**：Bricolage Grotesque + Schibsted Grotesk + Iosevka 字体；OKLCH 通道格式令牌；SVG grain 纹理；`--duration-*` / `--ease-out` 动效令牌
- **GSAP 动效**：Hero 入场动画（word-split + panel）、`prefers-reduced-motion` 全面防护
- **无障碍**：skip nav · main landmark · 键盘导航 · ARIA radiogroup · focus-visible ring · 触摸目标 44px

#### `apps/registry`

- `build.mjs` + `package.json` — registry 静态 JSON 生成脚本骨架

#### `apps/playground`

- `package.json` — 多框架联调沙盒骨架

---

## 路线图（Roadmap）

- [x] **M0** monorepo 脚手架：tokens + tailwind preset + core 跑通 Button，turbo / pnpm workspace / 共享 tsconfig
- [x] **M1** React 19 组件（19 个）+ `@polyui/next` 集成 + 文档站 `/zh` · `/en` 双语首页 + Vercel-ready 部署配置
- [x] **M2-preview** Vue 组件骨架（20 文件）+ `@polyui/nuxt` module 骨架（配方共享假设已验证）
- [x] **M3** `token.css` 三级定制体系 + 四套预设主题（amber / violet / blue / green）+ 文档站 Playground 实时换肤演示
- [x] **M4-preview** Svelte（14 文件）/ Solid（10 文件）组件骨架 + SvelteKit / SolidStart 集成骨架
- [x] **M6-preview** CLI 三命令（init / add / diff）+ registry 生成脚本骨架
- [ ] **M1-polish** React 组件单元测试（Vitest）+ Storybook / 文档站组件实时预览页
- [ ] **M2-complete** Vue 补全剩余组件（checkbox / switch / slider / tooltip / popover）+ Nuxt 集成端到端测试
- [ ] **M4-complete** Svelte 5 / Solid 组件补全 + SSR 水合冒烟测试
- [ ] **M5** 高级组件：Data Table / Virtual List / Carousel（TanStack / Embla 系优先）
- [ ] **M6-complete** CLI publish + 自托管 Registry 上线 Vercel（apps/registry → 静态路由）
- [ ] **M7** Form + Standard Schema（Zod / Valibot）跨框架校验
- [ ] **M8** Figma 令牌同步（W3C DTCG 格式）

---

## 现实约束与已知权衡

为避免踩坑，必须坦诚以下几点：

1. **逻辑无法 100% 统一。** 样式、令牌、variants 配方可共享；但组件的**交互与可访问性逻辑必须分框架实现**（Base UI / Reka / Bits / Kobalte 是四套不同的库）。这是 shadcn 多框架的固有成本，PolyUI 只能把这部分压到最薄。

2. **维护成本是 N 倍。** 每加一个"非引擎驱动"的组件，最坏要写 4 遍逻辑。所以高级组件**强烈优先**选 TanStack / Embla / Tiptap 这类自带多框架适配器的引擎。

3. **各框架成熟度不同。** Svelte 5 / Solid 的 headless 生态不如 React 完整，某些组件可能首发 React/Vue、后续补齐。

4. **不是"编译一次生成四端"。** PolyUI 不是 Mitosis 那种"一份源码编译到多框架"的方案（那条路对复杂组件可控性差）。我们选择**显式分框架适配 + 极致共享样式**，可控性优先。

5. **Web Components 路线已评估但未采用。** 它能"真正跨框架"，但 Shadow DOM 与 Tailwind 工具类、SSR 水合冲突明显，与"shadcn + Tailwind"的诉求相悖，故仅作备选。

---

## 命名 / License

- `PolyUI` 为开发代号，发布前请核实 npm scope `@polyui` 与 GitHub 组织名可用性。
- 建议 License：MIT。

---

<div align="center">
<sub>Built with TypeScript · TailwindCSS v4 · pnpm · Turborepo</sub>
</div>
