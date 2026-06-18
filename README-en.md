<div align="center">

# PolyUI

**One set of design tokens, many frontend frameworks. A cross-framework UI library built on the shadcn philosophy.**

React · Vue · Svelte · Solid ＋ meta-frameworks Next · Nuxt · SvelteKit · SolidStart

TailwindCSS v4 ｜ TypeScript ｜ pnpm monorepo

> ⚠️ `PolyUI` is a placeholder codename. Verify npm / GitHub name availability before publishing and replace globally.

</div>

---

## What is this

PolyUI is a **cross-framework design system**. It decouples the two things traditional UI libraries fuse together: **styling** and **logic**.

- **Styling / design-token layer** — pure CSS variables + TailwindCSS v4, **100% shared across frameworks**, and fully overridable via a user-supplied `token.css`.
- **Component-logic layer** — each framework implements interactions with its own most mature headless primitive, while exposing an **identical props / behavior contract**.

Writing `<Button variant="outline" size="lg">` in React looks, behaves, and is accessible **exactly the same** in Vue / Svelte / Solid, because they share one variant recipe and one token set.

---

## Current Status

### ✅ Components (54 per framework)

| Package          | Components | Files                       |
| ---------------- | ---------- | --------------------------- |
| `@polyui/react`  | 54         | 70                          |
| `@polyui/vue`    | 54         | 68                          |
| `@polyui/svelte` | 54         | 67                          |
| `@polyui/solid`  | 54         | 55                          |
| `@polyui/core`   | —          | 6 (variant recipes + utils) |

**Full component list** (all four frameworks):

accordion · alert · alert-dialog · aspect-ratio · avatar · badge · breadcrumb · button · button-group · calendar · card · carousel · chart · checkbox · collapsible · combobox · command · context-menu · dialog · direction · drawer · dropdown-menu · empty · field · hover-card · input · input-group · item · kbd · label · menubar · native-select · navigation-menu · pagination · popover · progress · radio-group · resizable · scroll-area · select · separator · sheet · sidebar · skeleton · slider · sonner · spinner · switch · table · tabs · textarea · toggle · toggle-group · tooltip

### ✅ Docs site (`apps/docs`)

- Next.js App Router, **44 component doc pages** + installation + theme customization
- **42 demo components**, each with code examples switchable across all four frameworks
- Bilingual routing `/zh` · `/en`, middleware auto-redirects based on cookie / `Accept-Language`
- Interactive Hero: four-framework tabs + live login-card preview + HUE / radius / dark-mode controls
- Deployed to Vercel, `.next/` build artifacts complete

### ✅ Infrastructure

| Package / Module   | Status   | Contents                                                                        |
| ------------------ | -------- | ------------------------------------------------------------------------------- |
| `@polyui/tokens`   | ✅       | `tokens.css` full semantic tokens + amber / blue / green / violet theme presets |
| `@polyui/tailwind` | ✅       | `preset.css` (`@theme inline` mapping) + `animations.css`                       |
| `@polyui/core`     | ✅       | `tailwind-variants` recipes, `cn()`, shared types                               |
| `@polyui/cli`      | ✅ ready | `init` / `add` / `diff` commands, ~1900 LOC                                     |
| `@polyui/next`     | ✅       | Provider + font presets, RSC boundary helpers                                   |
| `shared/tsconfig`  | ✅       | base / library / react / vue / svelte / solid — 7 configs                       |
| `shared/tsup`      | ✅       | Shared bundling config per framework                                            |

### 🔧 Scaffolded / In Progress

| Package / Module     | Status      | Notes                                                |
| -------------------- | ----------- | ---------------------------------------------------- |
| `@polyui/nuxt`       | 🔧 stub     | `module.ts` skeleton, auto-inject logic pending      |
| `@polyui/sveltekit`  | 🔧 stub     | Export file only                                     |
| `@polyui/solidstart` | 🔧 stub     | Export file only                                     |
| `apps/registry`      | 🔧 scaffold | Build script exists, JSON content not yet generated  |
| `apps/playground`    | 🔧 scaffold | Multi-framework sandbox, not yet implemented         |
| Component unit tests | 🔧 partial  | `@polyui/core` has tests, framework packages pending |

---

## Architecture overview

```
┌─────────────────────────────────────────────────────────┐
│  Layer 3 · Adapter layer                                 │
│  @polyui/react  @polyui/vue  @polyui/svelte  @polyui/solid│
│  Base UI        Reka UI      Bits UI         Kobalte      │
└───────────────────────────┬─────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│  Layer 2 · Recipe layer — framework-agnostic pure JS     │
│  @polyui/core — tailwind-variants defines variant recipes│
│  buttonVariants({ variant, size }) → returns class string│
└───────────────────────────┬─────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│  Layer 1 · Token layer — pure CSS                        │
│  @polyui/tokens — CSS variables  @polyui/tailwind — preset│
│  Users override at this layer via token.css, no rebuild  │
└─────────────────────────────────────────────────────────┘
```

**Key insight**: `tailwind-variants` is a pure function — input props, output a className string — and **runs in any framework**. "Which variant maps to which classes" is written once in `@polyui/core` and imported by all four framework packages.

---

## Monorepo structure

```
polyui/
├── packages/
│   ├── tokens/            # tokens.css + 4 theme presets
│   ├── tailwind/          # TailwindCSS v4 preset + animations
│   ├── core/              # variants(tv), cn(), types, schema
│   ├── react/             # 54 React components (Base UI)
│   ├── vue/               # 54 Vue components (Reka UI)
│   ├── svelte/            # 54 Svelte components (Bits UI)
│   ├── solid/             # 54 Solid components (Kobalte)
│   └── cli/               # polyui CLI (init / add / diff)
├── integrations/
│   ├── next/              # RSC boundary helpers + font presets ✅
│   ├── nuxt/              # Nuxt Module scaffold 🔧
│   ├── sveltekit/         # SSR wrapper scaffold 🔧
│   └── solidstart/        # SSR entry scaffold 🔧
├── apps/
│   ├── docs/              # Docs site (Next.js, live on Vercel) ✅
│   ├── registry/          # Component registry build script 🔧
│   └── playground/        # Multi-framework sandbox scaffold 🔧
└── shared/
    ├── tsconfig/          # 7 shared tsconfigs
    └── tsup/              # Shared bundling config
```

---

## Theming & style override

### Tier 1 · Override tokens (runtime, no build)

```css
/* your project · app.css */
@import "@polyui/tokens"; /* library defaults */
@import "./token.css"; /* your overrides — these win */
```

```css
/* token.css — only what you change */
:root {
  --primary: oklch(0.55 0.22 264);
  --radius: 1rem;
}
```

### Tier 2 · Extend the Tailwind preset

```css
@import "tailwindcss";
@import "@polyui/tailwind/preset";

@theme {
  --color-brand: oklch(0.7 0.15 200);
}
```

### Tier 3 · Eject (total control)

```bash
pnpm dlx polyui add button --eject
# source lands at src/components/ui/, no longer upgraded by the lib
```

---

## Quick start

```bash
# Add components (auto-adapts to the framework in polyui.config.ts)
pnpm dlx polyui init --framework next
pnpm dlx polyui add button card dialog
```

`polyui.config.ts` example:

```ts
import { defineConfig } from "@polyui/cli"

export default defineConfig({
  framework: "next", // react | next | vue | nuxt | svelte | sveltekit | solid | solidstart
  tokens: "./src/styles/token.css",
  components: "./src/components/ui",
  rsc: true, // Next.js App Router: auto-add "use client"
})
```

---

## Usage examples

Same props, aligned usage across four frameworks:

```tsx
// React / Solid
import { Button } from "@polyui/react" // or @polyui/solid
;<Button variant="outline" size="lg" onClick={save}>
  Save
</Button>
```

```vue
<!-- Vue -->
<script setup>
import { Button } from "@polyui/vue"
</script>
<template>
  <Button variant="outline" size="lg" @click="save">Save</Button>
</template>
```

```svelte
<!-- Svelte -->
<script>import { Button } from "@polyui/svelte"</script>
<Button variant="outline" size="lg" onclick={save}>Save</Button>
```

---

## Tech stack

| Category            | Choice                                             |
| ------------------- | -------------------------------------------------- |
| Language            | TypeScript 6.x, strict                             |
| Styling             | TailwindCSS v4 (CSS-first, `@theme`)               |
| Variant system      | tailwind-variants (pure function, cross-framework) |
| React primitive     | Base UI (`@base-ui/react` v1)                      |
| Vue primitive       | Reka UI                                            |
| Svelte primitive    | Bits UI                                            |
| Solid primitive     | Kobalte                                            |
| Package manager     | pnpm workspace                                     |
| Build orchestration | Turborepo                                          |
| Component bundling  | tsup                                               |
| Release             | Changesets                                         |
| Docs site           | Next.js App Router + custom MDX                    |

---

## Local development

```bash
git clone <repo> && cd polyui
pnpm install
pnpm dev          # turbo parallel watch + starts docs site
pnpm build        # full build
pnpm test         # Vitest (core recipes + token snapshots)
pnpm lint         # oxlint
pnpm changeset    # record a change
```

Conventions:

- New components: **write the variant recipe in `@polyui/core` first**, then adapt per framework
- Tokens are maintained only in `@polyui/tokens`; never hardcode colors in framework packages
- Keep all four framework components in sync, maintaining API alignment

---

## Roadmap

- [x] Monorepo infrastructure (turbo / pnpm / tsconfig / tsup)
- [x] `@polyui/tokens` tokens + 4 theme presets
- [x] `@polyui/core` variant recipe system (54 components)
- [x] React / Vue / Svelte / Solid — 54 components each
- [x] `@polyui/next` integration (RSC / font)
- [x] `@polyui/cli` init / add / diff commands
- [x] Docs site (44 pages + bilingual + interactive Hero)
- [ ] Nuxt / SvelteKit / SolidStart integration completion
- [ ] Component unit tests completion (framework packages)
- [ ] `apps/registry` static JSON live on Vercel
- [ ] `apps/playground` multi-framework sandbox
- [ ] Form + Standard Schema (Zod / Valibot) cross-framework validation
- [ ] Figma token sync (W3C DTCG format)

---

## Constraints & known tradeoffs

1. **Logic can't be 100% unified.** Styling, tokens, and variant recipes are shared; but interaction logic must be implemented per framework (Base UI / Reka / Bits / Kobalte are four different libraries). This is the inherent cost of a multi-framework approach.
2. **Maintenance cost is N×.** Each "non-engine-driven" component may need logic written up to 4 times. Advanced components strongly prefer engines like TanStack / Embla that ship multi-framework adapters.
3. **Not "compile once, generate four targets."** PolyUI is not a Mitosis-style approach. We choose **explicit per-framework adapters + maximally shared styling** — control first.

---

<div align="center">
<sub>Built with TypeScript · TailwindCSS v4 · pnpm · Turborepo</sub>
</div>
