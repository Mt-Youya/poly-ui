<div align="center">

# PolyUI

**一套设计令牌，多个前端框架。基于 shadcn 理念的跨框架 UI 库。**

React · Vue · Svelte · Solid ＋ 元框架 Next · Nuxt · SvelteKit · SolidStart

TailwindCSS v4 ｜ TypeScript ｜ pnpm monorepo

> ⚠️ `PolyUI` 为占位代号，发布前请确认 npm / GitHub 名称未被占用后替换全局命名。

</div>

---

## 这是什么

PolyUI 是一套**跨框架设计系统**。它把 UI 库里的"样式"与"逻辑"拆开：

- **样式 / 设计令牌层** —— 纯 CSS 变量 + TailwindCSS v4，**100% 跨框架共享**，可被用户的 `token.css` 完全覆盖。
- **组件逻辑层** —— 每个框架用各自最成熟的 headless 原语实现，但对外暴露**一致的 props / 行为契约**。

`<Button variant="outline" size="lg">` 在 React / Vue / Svelte / Solid 里写法、外观、可访问性行为**完全一致**，因为它们共用同一套 variants 配方和同一套令牌。

---

## 当前完成状态

### ✅ 组件（四框架各 54 个）

| 包               | 组件数 | 文件数                    |
| ---------------- | ------ | ------------------------- |
| `@polyui/react`  | 54     | 70                        |
| `@polyui/vue`    | 54     | 68                        |
| `@polyui/svelte` | 54     | 67                        |
| `@polyui/solid`  | 54     | 55                        |
| `@polyui/core`   | —      | 6（variants 配方 + 工具） |

**组件清单**（四框架全部覆盖）：

accordion · alert · alert-dialog · aspect-ratio · avatar · badge · breadcrumb · button · button-group · calendar · card · carousel · chart · checkbox · collapsible · combobox · command · context-menu · dialog · direction · drawer · dropdown-menu · empty · field · hover-card · input · input-group · item · kbd · label · menubar · native-select · navigation-menu · pagination · popover · progress · radio-group · resizable · scroll-area · select · separator · sheet · sidebar · skeleton · slider · sonner · spinner · switch · table · tabs · textarea · toggle · toggle-group · tooltip

### ✅ 文档站（`apps/docs`）

- Next.js App Router，**44 个组件文档页** + 安装 + 主题定制
- **42 个 Demo 组件**，每个均含四框架代码示例切换
- 双语路由 `/zh` · `/en`，中间件按 cookie / `Accept-Language` 自动跳转
- 交互式 Hero：四框架 tab + 登录卡实时预览 + HUE / 圆角 / 暗色模式控件
- 已部署 Vercel，`.next/` 构建产物完整

### ✅ 基础设施

| 包 / 模块          | 状态    | 内容                                                               |
| ------------------ | ------- | ------------------------------------------------------------------ |
| `@polyui/tokens`   | ✅      | `tokens.css` 完整语义令牌 + amber / blue / green / violet 四套主题 |
| `@polyui/tailwind` | ✅      | `preset.css`（`@theme inline` 映射）+ `animations.css`             |
| `@polyui/core`     | ✅      | `tailwind-variants` 配方、`cn()`、共享类型                         |
| `@polyui/cli`      | ✅ 可用 | `init` / `add` / `diff` 三命令，~1900 LOC                          |
| `@polyui/next`     | ✅      | Provider + 字体预设，RSC 边界辅助                                  |
| `shared/tsconfig`  | ✅      | base / library / react / vue / svelte / solid 七套配置             |
| `shared/tsup`      | ✅      | 各框架共享打包配置                                                 |

### 🔧 骨架 / 待完善

| 包 / 模块            | 状态    | 说明                               |
| -------------------- | ------- | ---------------------------------- |
| `@polyui/nuxt`       | 🔧 存根 | `module.ts` 骨架，自动注入逻辑待补 |
| `@polyui/sveltekit`  | 🔧 存根 | 仅导出文件                         |
| `@polyui/solidstart` | 🔧 存根 | 仅导出文件                         |
| `apps/registry`      | 🔧 骨架 | 构建脚本存在，JSON 内容未生成      |
| `apps/playground`    | 🔧 骨架 | 多框架沙盒，尚无实现               |
| 组件单元测试         | 🔧 部分 | `@polyui/core` 有测试，框架包待补  |

---

## 架构概览

```
┌─────────────────────────────────────────────────────────┐
│  Layer 3 · 框架适配层                                     │
│  @polyui/react  @polyui/vue  @polyui/svelte  @polyui/solid│
│  Base UI        Reka UI      Bits UI         Kobalte      │
└───────────────────────────┬─────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│  Layer 2 · 配方层（框架无关）                              │
│  @polyui/core — tailwind-variants 定义 variants 配方      │
│  buttonVariants({ variant, size }) → className 字符串     │
└───────────────────────────┬─────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│  Layer 1 · 令牌层（纯 CSS）                               │
│  @polyui/tokens — CSS 变量  @polyui/tailwind — preset     │
│  用户的 token.css 在这一层覆盖，无需重新构建               │
└─────────────────────────────────────────────────────────┘
```

**关键设计**：`tailwind-variants` 是纯函数，输入 props 输出 className，**在任何框架里都能跑**。"哪个 variant 对应哪些 class"只写一次放在 `@polyui/core`，四个框架包都 import 它。

---

## Monorepo 结构

```
polyui/
├── packages/
│   ├── tokens/            # tokens.css + 4 套主题预设
│   ├── tailwind/          # TailwindCSS v4 preset + animations
│   ├── core/              # variants(tv)、cn()、类型、schema
│   ├── react/             # 54 个 React 组件（Base UI）
│   ├── vue/               # 54 个 Vue 组件（Reka UI）
│   ├── svelte/            # 54 个 Svelte 组件（Bits UI）
│   ├── solid/             # 54 个 Solid 组件（Kobalte）
│   └── cli/               # polyui CLI（init / add / diff）
├── integrations/
│   ├── next/              # RSC 边界辅助 + 字体预设 ✅
│   ├── nuxt/              # Nuxt Module 骨架 🔧
│   ├── sveltekit/         # SSR 封装骨架 🔧
│   └── solidstart/        # SSR 入口骨架 🔧
├── apps/
│   ├── docs/              # 文档站（Next.js，已上线）✅
│   ├── registry/          # 组件 registry 生成脚本 🔧
│   └── playground/        # 多框架联调沙盒骨架 🔧
└── shared/
    ├── tsconfig/          # 7 套共享 tsconfig
    └── tsup/              # 共享打包配置
```

---

## 主题与样式覆盖

### 等级 1 · 覆盖令牌（运行时，零构建）

```css
/* 你的项目 · app.css */
@import "@polyui/tokens";
@import "./token.css"; /* 后者胜出 */
```

```css
/* token.css —— 只写要改的 */
:root {
  --primary: oklch(0.55 0.22 264);
  --radius: 1rem;
}
```

### 等级 2 · 扩展 Tailwind preset

```css
@import "tailwindcss";
@import "@polyui/tailwind/preset";

@theme {
  --color-brand: oklch(0.7 0.15 200);
}
```

### 等级 3 · Eject（完全控制）

```bash
pnpm dlx polyui add button --eject
# 源码落到 src/components/ui/，不再随库升级
```

---

## 快速开始

```bash
# 添加组件（根据 polyui.config.ts 中的 framework 自动适配）
pnpm dlx polyui init --framework next
pnpm dlx polyui add button card dialog
```

`polyui.config.ts` 示例：

```ts
import { defineConfig } from "@polyui/cli"

export default defineConfig({
  framework: "next", // react | next | vue | nuxt | svelte | sveltekit | solid | solidstart
  tokens: "./src/styles/token.css",
  components: "./src/components/ui",
  rsc: true, // Next.js App Router：自动加 "use client"
})
```

---

## 使用示例

四框架 props 对齐：

```tsx
// React / Solid
import { Button } from "@polyui/react" // 或 @polyui/solid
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
<script>import { Button } from "@polyui/svelte"</script>
<Button variant="outline" size="lg" onclick={save}>保存</Button>
```

---

## 技术栈

| 类别        | 选型                                  |
| ----------- | ------------------------------------- |
| 语言        | TypeScript 6.x，strict                |
| 样式        | TailwindCSS v4（CSS-first，`@theme`） |
| 变体系统    | tailwind-variants（纯函数，跨框架）   |
| React 原语  | Base UI（`@base-ui/react` v1）        |
| Vue 原语    | Reka UI                               |
| Svelte 原语 | Bits UI                               |
| Solid 原语  | Kobalte                               |
| 包管理      | pnpm workspace                        |
| 构建编排    | Turborepo                             |
| 组件打包    | tsup                                  |
| 版本发布    | Changesets                            |
| 文档站      | Next.js App Router + 自定义 MDX       |

---

## 本地开发

```bash
git clone <repo> && cd polyui
pnpm install
pnpm dev          # turbo 并行 watch + 启动 docs 站
pnpm build        # 全量构建
pnpm test         # Vitest（core 配方 + 令牌快照）
pnpm lint         # oxlint
pnpm changeset    # 记录变更
```

开发约定：

- 新组件**先在 `@polyui/core` 写 variants 配方**，再各框架包适配
- 令牌只在 `@polyui/tokens` 维护，禁止在框架包里写死颜色
- 四框架组件文件同步维护，保持 API 对齐

---

## 路线图

- [x] Monorepo 基础设施（turbo / pnpm / tsconfig / tsup）
- [x] `@polyui/tokens` 令牌 + 4 套主题预设
- [x] `@polyui/core` variants 配方体系（54 个组件）
- [x] React / Vue / Svelte / Solid 各 54 个组件
- [x] `@polyui/next` 集成（RSC / 字体）
- [x] `@polyui/cli` init / add / diff 命令
- [x] 文档站（44 页 + 双语 + 交互式 Hero）
- [ ] Nuxt / SvelteKit / SolidStart 集成补全
- [ ] 组件单元测试补全（框架包）
- [ ] `apps/registry` 静态 JSON 上线 Vercel
- [ ] `apps/playground` 多框架联调沙盒
- [ ] Form + Standard Schema（Zod / Valibot）跨框架校验
- [ ] Figma 令牌同步（W3C DTCG 格式）

---

## 已知权衡

1. **交互逻辑分框架实现。** 样式/令牌/variants 可共享；但 headless 交互逻辑必须分框架实现（Base UI / Reka / Bits / Kobalte 是四套库）。这是跨框架方案的固有成本。
2. **维护成本是 N 倍。** 每个"非引擎驱动"组件最坏要写 4 遍。高级组件优先选 TanStack / Embla 等自带多框架适配器的引擎。
3. **不是"编译一次生成四端"。** 不是 Mitosis 方案。选择**显式分框架适配 + 极致共享样式**，可控性优先。

---

<div align="center">
<sub>Built with TypeScript · TailwindCSS v4 · pnpm · Turborepo</sub>
</div>
