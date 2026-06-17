<div align="center">

# PolyUI

**One set of design tokens, many frontend frameworks. A cross-framework UI library built on the shadcn philosophy.**

React · Vue · Svelte · Solid ＋ meta-frameworks Next · Nuxt · SvelteKit · SolidStart (first-class, SSR / RSC friendly)

TailwindCSS v4 ｜ TypeScript ｜ pnpm monorepo

> ⚠️ `PolyUI` is a placeholder codename. Verify npm / GitHub name availability before publishing and replace globally.

</div>

---

## What is this

PolyUI is not "yet another React component library" — it's a **cross-framework design system**. It decouples the two things traditional UI libraries fuse together: **styling** and **logic**.

- **Styling / design-token layer** — described with CSS variables + TailwindCSS v4. **100% shared across frameworks**, and fully overridable via a user-supplied `token.css`.
- **Component-logic layer** — each framework implements interactions with its own most mature headless primitive, while exposing an **identical props / behavior contract**.

In other words: writing `<Button variant="outline" size="lg">` in React looks, behaves, and is accessible **exactly the same** in Vue / Svelte / Solid, because they share one variant recipe and one token set.

### Why this design

Porting shadcn to every framework directly is unrealistic — shadcn was originally built only on Radix UI (React-only). The community has fragmented ports: `shadcn-vue` (Reka UI), `shadcn-svelte` (Bits UI), `shadcn-solid` (Kobalte). They each go their own way, tokens don't interoperate, and they upgrade independently.

> On the React side, PolyUI picks **Base UI** (`@base-ui/react`, by the MUI/Radix/Floating UI team, v1.0 shipped Dec 2025) over Radix. Reasons: after Radix was acquired by WorkOS its update velocity slowed for some components, Base UI is now the more actively maintained primitive layer, and **shadcn officially supports Base UI as a primitive option**. Its "named slots + state exposed via `data-[state]`" model pairs naturally with Tailwind utilities, it has built-in Floating UI positioning, and it ships Combobox / Autocomplete / multi-select that Radix long lacked.

PolyUI's goal is to re-converge those "four fragmented sets" back to a **single source of truth**: one token set, one Tailwind preset, one variant recipe, with the framework adapter layer kept as thin as possible.

---

## Core features

| Feature                               | Description                                                                          |
| ------------------------------------- | ------------------------------------------------------------------------------------ |
| 🎨 **Token-driven theming**           | Every color / radius / spacing / shadow is a CSS variable — re-theme with no rebuild |
| 📄 **`token.css` override**           | Users override all design tokens with a single file; three progressive tiers         |
| 🧩 **Consistent cross-framework API** | One props contract — React/Vue/Svelte/Solid usage aligned                            |
| ⚡ **TailwindCSS v4**                 | CSS-first config (`@theme`), native CSS variables, faster builds                     |
| 🚀 **Advanced, universal components** | Prioritizes headless engines that ship multi-framework adapters (see below)          |
| 🛠️ **CLI + Registry**                 | shadcn-style `polyui add <component>`, self-hostable on Vercel                       |
| 📦 **pnpm + Turborepo**               | Monorepo + remote caching, first-class Vercel support                                |
| 🔒 **Fully ejectable**                | Not happy? Copy component source into your project for total control                 |

---

## Design philosophy & architecture

PolyUI uses a **three-layer separation** model. Understand these three layers and you understand the whole library.

```
┌─────────────────────────────────────────────────────────┐
│  Layer 3 · Adapter layer                                 │
│  @polyui/react   @polyui/vue   @polyui/svelte   @polyui/solid │
│  · Each implements interaction + a11y via Base UI / Reka / Bits / Kobalte │
│  · But props names, slots, behavior contract are unified │
│  · Only responsible for "rendering tokens + variants to DOM" │
└───────────────────────────┬─────────────────────────────┘
                            │ depends on
┌───────────────────────────▼─────────────────────────────┐
│  Layer 2 · Recipe layer — framework-agnostic pure JS     │
│  @polyui/core                                            │
│  · tailwind-variants (tv) defines each component's class combos │
│  · buttonVariants({ variant, size }) → returns class string │
│  · Shared TypeScript types, utils (cn), Standard Schema  │
└───────────────────────────┬─────────────────────────────┘
                            │ references
┌───────────────────────────▼─────────────────────────────┐
│  Layer 1 · Token layer — pure CSS / config               │
│  @polyui/tokens  +  @polyui/tailwind (preset)            │
│  · tokens.css: --background / --primary / --radius ...    │
│  · Tailwind v4 preset: maps semantic tokens to utilities │
│  · This is exactly what the user's token.css overrides   │
└─────────────────────────────────────────────────────────┘
```

**Key insight**: `tailwind-variants` / `cva` are pure functions — input props, output a className string — and **run in any framework**. So "which variant maps to which classes" can be written once in `@polyui/core` and imported by all four framework packages. The framework packages are left with only the differences: "how to bind that string to the DOM + how to handle interaction logic."

---

## Monorepo structure

```
polyui/
├── packages/
│   ├── tokens/            # Design tokens: tokens.css, dark.css, theme presets
│   ├── tailwind/          # TailwindCSS v4 preset (@theme mapping)
│   ├── core/              # Framework-agnostic: variants(tv), cn(), types, schema
│   ├── react/             # React components (Base UI) → also serves Next.js
│   ├── vue/               # Vue components (Reka UI) → also serves Nuxt
│   ├── svelte/            # Svelte components (Bits UI / Melt) → also serves SvelteKit
│   ├── solid/             # Solid components (Kobalte / Corvu) → also serves SolidStart
│   └── cli/               # polyui CLI + registry generator
├── integrations/         # Meta-framework integrations (optional, better DX)
│   ├── nuxt/              # @polyui/nuxt — Nuxt Module (auto-inject CSS / components)
│   ├── next/              # @polyui/next — RSC boundary helpers, font/CSS presets
│   ├── sveltekit/         # @polyui/sveltekit — SSR-safe wrappers, hooks presets
│   └── solidstart/        # @polyui/solid-start — SSR entry presets
├── apps/
│   ├── docs/              # Docs site (Next.js + Fumadocs, deployed to Vercel)
│   ├── registry/          # Component registry (static JSON, co-hostable)
│   └── playground/        # Multi-framework sandbox (incl. 4 minimal meta-framework apps)
├── tooling/
│   ├── tsconfig/          # Shared tsconfig
│   ├── tsup/              # Shared bundling config
│   └── oxc/              # Shared oxlint + oxfmt config (lint + format)
├── pnpm-workspace.yaml
├── .oxlintrc.json
├── .oxfmtrc.json
└── package.json
```

---

## Tech stack

| Category            | Choice                        | Rationale                                                                                                                                                                                             |
| ------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language            | TypeScript **6.x**            | Shipped Mar 2026; `strict` on by default, ESM by default, drops ES5/AMD/UMD legacy — the bridge to the Go-based TS7, ideal for a greenfield repo                                                      |
| Styling             | TailwindCSS **v4**            | CSS-first, `@theme`, native CSS variables, faster                                                                                                                                                     |
| Package manager     | pnpm workspace                | Monorepo standard, hard-links save space                                                                                                                                                              |
| Build orchestration | Turborepo                     | Incremental builds + remote cache, native Vercel support                                                                                                                                              |
| Component bundling  | tsup / unbuild                | Multi-entry, ESM-first, emits `.d.ts`                                                                                                                                                                 |
| Variant system      | tailwind-variants             | Pure function, cross-framework, supports slots / composition                                                                                                                                          |
| Validation          | Standard Schema (Zod/Valibot) | Form validation reused across frameworks                                                                                                                                                              |
| Release             | Changesets                    | Auto changelog + multi-package versioning                                                                                                                                                             |
| Lint / Format       | **OXC** (oxlint + oxfmt)      | One Rust toolchain for both lint + format. oxlint is stable 1.x; oxfmt is Prettier-compatible, ~30× faster, and sorts imports + Tailwind classes — no ESLint/Prettier plugin sprawl or rule conflicts |
| Docs site           | Next.js + Fumadocs            | MDX, live component preview, Vercel deploy                                                                                                                                                            |

> Per-framework headless base: **React → Base UI** (`@base-ui/react`), **Vue → Reka UI**, **Svelte → Bits UI / Melt UI**, **Solid → Kobalte / Corvu**.
> oxfmt is still 0.x (fast-moving, already widely adopted); if you need 100% stability, keep Prettier as a formatting fallback and run oxlint for linting.

---

## Theming & style override (`token.css`)

This is PolyUI's most central capability. There are **three tiers** of customization, from zero-cost to total control.

### Tier 1 · Override tokens (runtime, no build)

Every visual property in PolyUI is a CSS variable. Default tokens live in `@polyui/tokens`'s `tokens.css` (using the shadcn Tailwind v4 pattern):

```css
/* @polyui/tokens/tokens.css — library defaults */
@import "tailwindcss";
@custom-variant dark (&:is(.dark *));

:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --border: oklch(0.922 0 0);
  --radius: 0.625rem;
  /* ...full token set in packages/tokens */
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  /* ...dark overrides */
}

/* Map semantic tokens to Tailwind utilities: bg-primary → var(--primary) */
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --radius-lg: var(--radius);
  /* ... */
}
```

Users just drop a `token.css` **after** importing the library tokens in their entry CSS, redefining variables. The CSS cascade takes over and **all components re-theme at runtime, no rebuild required**:

```css
/* your project · app.css */
@import "@polyui/tokens"; /* 1. import library defaults first */
@import "./token.css"; /* 2. then your overrides — these win */
```

```css
/* your project · token.css — only what you change */
:root {
  --primary: oklch(0.55 0.22 264); /* primary → violet */
  --radius: 1rem; /* rounder corners */
  --font-sans: "Inter", system-ui;
}
.dark {
  --primary: oklch(0.62 0.2 264);
}
```

### Tier 2 · Extend the Tailwind preset (build-time)

When you need new utilities, breakpoints, or custom shadows, import PolyUI's preset and extend:

```css
/* your project · app.css */
@import "tailwindcss";
@import "@polyui/tailwind/preset";

@theme {
  --color-brand: oklch(0.7 0.15 200); /* adds bg-brand utility */
  --breakpoint-3xl: 120rem;
}
```

### Tier 3 · Eject (total control)

Use the CLI to copy component source straight into your project — the component is now yours, change anything. This is exactly shadcn's "non-dependency" philosophy:

```bash
pnpm dlx polyui add button --eject
# source lands at src/components/ui/button.tsx, no longer upgraded by the lib
```

### Config file `polyui.config.ts`

The CLI reads a config at your project root to know your framework, token location, and component output dir:

```ts
// polyui.config.ts
import { defineConfig } from "@polyui/cli"

export default defineConfig({
  // base framework or meta-framework, both work:
  // react | next | vue | nuxt | svelte | sveltekit | solid | solidstart
  framework: "next",
  style: "default", // built-in theme preset
  tokens: "./src/styles/token.css",
  components: "./src/components/ui",
  aliases: { ui: "@/components/ui", utils: "@/lib/utils" },
  tailwind: { css: "./src/styles/app.css" },
  rsc: true, // Next.js App Router: auto-add "use client" to interactive components
})
```

---

## Supported frameworks & meta-frameworks

PolyUI's four base packages also serve their respective meta-frameworks — meta-frameworks aren't "barely working," they're **first-class citizens**.

| Base framework | Package          | Headless primitive | Meta-framework                   | Meta-framework notes                                                                                    |
| -------------- | ---------------- | ------------------ | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| React          | `@polyui/react`  | Base UI            | **Next.js** (App Router / Pages) | Interactive components auto-get `"use client"`; pure presentational stays RSC; CSS in `app/globals.css` |
| Vue 3          | `@polyui/vue`    | Reka UI            | **Nuxt**                         | Ships `@polyui/nuxt` Module — auto-injects token CSS + auto-imports components                          |
| Svelte 5       | `@polyui/svelte` | Bits UI / Melt     | **SvelteKit**                    | SSR-safe (no direct `window` access); CSS in `src/app.css`                                              |
| Solid          | `@polyui/solid`  | Kobalte / Corvu    | **SolidStart**                   | SSR entry preset; isomorphic-render safe                                                                |

### Why meta-frameworks are "naturally friendly"

Design tokens are **pure CSS variables** — at SSR time they're already written into the HTML's `:root`, with **no client-side JS injecting the theme**. Two direct benefits:

- **Zero FOUC (no style flash)** — the first HTML paint already carries the correct tokens; no white-then-styled flash.
- **SSR-safe dark mode** — the `.dark` class is set on `<html>` early by the server/inline script, so hydration never mismatches.

The only framework difference is in the interaction-logic layer:

- **Next.js App Router (RSC)** — components with state/events like `Dialog`, `Dropdown` need `"use client"` (the CLI adds it automatically); pure presentational components like `Card`, `Badge` stay Server Components with zero client JS.
- **Nuxt** — with `@polyui/nuxt` installed, token CSS auto-injects and components auto-import, no manual import needed.
- **SvelteKit / SolidStart** — use the base packages directly; CLI init writes an SSR-safe global CSS entry.

### Per-meta-framework init

```bash
pnpm dlx polyui init --framework next        # Next.js (App Router)
pnpm dlx polyui init --framework nuxt        # Nuxt (+ @polyui/nuxt module)
pnpm dlx polyui init --framework sveltekit   # SvelteKit
pnpm dlx polyui init --framework solidstart  # SolidStart
```

---

## Component catalog

### Base components (full shadcn coverage)

Button, Input, Textarea, Select, Checkbox, Radio, Switch, Slider, Label, Badge, Avatar, Card, Separator, Dialog, Drawer, Sheet, Popover, Tooltip, Dropdown Menu, Context Menu, Tabs, Accordion, Alert, Toast/Sonner, Progress, Skeleton, Pagination, Breadcrumb, Table (basic)…

### Advanced / universal components (the hard part)

Advanced components are the hardest to make "universal" because interaction logic differs heavily across frameworks. PolyUI's strategy: **prioritize libraries whose underlying engine is already framework-agnostic and which officially provide multi-framework adapters** — then logic is a thin wrapper and styling is 100% shared.

| Component                        | Underlying engine                           | Why it can be universal                                                     |
| -------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------- |
| **Data Table**                   | TanStack Table                              | Framework-agnostic core, official React/Vue/Svelte/Solid adapters           |
| **Virtual List**                 | TanStack Virtual                            | Same — all four adapters available                                          |
| **Carousel**                     | Embla Carousel                              | Framework-agnostic core + thin per-framework wrappers                       |
| **Rich Text Editor**             | Tiptap / ProseMirror                        | ProseMirror is framework-agnostic, Tiptap provides multi-framework bindings |
| **Combobox / Command**           | Per-framework headless + shared variants    | Behavior contract unified                                                   |
| **Date / Range Picker**          | Shared date logic + framework rendering     | Date math extracted to core                                                 |
| **Form**                         | Standard Schema (Zod/Valibot)               | Validation schema reused across frameworks, rendering per-framework         |
| **Charts**                       | Per-framework (Recharts / LayerChart, etc.) | Only style tokens shared, best engine per framework                         |
| **File Dropzone / Upload**       | Shared logic + framework events             | —                                                                           |
| **Tree View / Kanban / Stepper** | Headless state machine + shared styling     | —                                                                           |

> Honestly: a few advanced components (e.g. Charts) can't unify at the engine layer due to ecosystem limits — they only guarantee **consistent tokens & visuals** while using the best implementation per framework. See [Constraints](#constraints--known-tradeoffs).

---

## Quick start

```bash
# Next.js (App Router)
pnpm dlx polyui init --framework next
pnpm dlx polyui add button card dialog

# Nuxt
pnpm dlx polyui init --framework nuxt
pnpm dlx polyui add button card dialog
```

`init` will: write `polyui.config.ts`, inject tokens into the meta-framework's global CSS (Next → `app/globals.css`, Nuxt → `assets/css/app.css`, SvelteKit → `src/app.css`, SolidStart → `src/app.css`), configure Tailwind v4, and install the right peer deps (Nuxt additionally installs the `@polyui/nuxt` module).

---

## Usage examples

Same props, aligned usage across four frameworks:

```tsx
// React
import { Button } from "@polyui/react"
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
<script>import { Button } from "@polyui/svelte";</script>
<Button variant="outline" size="lg" onclick={save}>Save</Button>
```

```tsx
// Solid
import { Button } from "@polyui/solid"
;<Button variant="outline" size="lg" onClick={save}>
  Save
</Button>
```

---

## CLI & Registry

PolyUI follows shadcn's **registry** idea: components aren't npm black boxes but a JSON description the CLI can pull and copy locally.

```bash
polyui init                  # init project config + tokens
polyui add <component>       # add a component (per config framework)
polyui add <c> --eject       # copy source, detach from upgrades
polyui diff <component>      # diff local vs latest
polyui registry build        # generate registry JSON from packages/*
```

The registry is just a pile of static JSON files, **co-hostable with the docs site on Vercel** (`apps/registry`); teams can also self-host a private registry pointing at internal components.

---

## Deployment (Vercel)

**Yes, and it's very smooth.** Distinguish two things:

- **npm packages** (`packages/*`) → published to the npm registry via Changesets, not "deployed."
- **Docs site + Registry** (`apps/docs`, `apps/registry`) → deployed to Vercel.

Vercel has **first-class support for Turborepo monorepos**:

```
Vercel project settings
├── Root Directory:  apps/docs
├── Build Command:   turbo run build --filter=docs
├── Install Command: pnpm install
└── Turborepo Remote Cache enabled automatically (faster team builds)
```

Steps: connect the GitHub repo → Vercel auto-detects Turborepo → set `apps/docs` as root → done. Registry site works the same way (or ships as a static route of docs).

```bash
# Publish npm packages (independent of Vercel deploy)
pnpm changeset            # record changes
pnpm changeset version    # bump versions + generate changelog
pnpm changeset publish    # publish to npm
```

---

## Local development

```bash
git clone <repo> && cd polyui
pnpm install
pnpm dev          # turbo runs all package watchers + docs site in parallel
pnpm build        # full build
pnpm test         # Vitest (core recipes, token snapshots, component smoke tests)
pnpm lint         # oxlint
pnpm format       # oxfmt (use --check in CI)
pnpm changeset    # record a change
```

Conventions:

- New components: **write the variant recipe in `@polyui/core` first**, then adapt per framework, guaranteeing four-way consistency.
- Tokens are maintained only in `@polyui/tokens`; never hardcode colors in framework packages.
- Docs site / component showcase follow the team's UI quality baseline (impeccable-taste / baseline-ui / ui-ux-pro-max design guidelines) — aiming for "professional out of the box."

---

## Roadmap

- [ ] **M0** Monorepo scaffold: tokens + tailwind preset + core + react with a working Button
- [ ] **M1** Full React base components + Next.js App Router (RSC) validation + docs site on Vercel
- [ ] **M2** Vue adapter parity + Nuxt module (validate "shared recipe" + meta-framework integration hypotheses)
- [ ] **M3** `token.css` three-tier customization + theme marketplace (multiple presets)
- [ ] **M4** Svelte / Solid adapters + SvelteKit / SolidStart SSR validation
- [ ] **M5** Advanced components: Data Table / Virtual List / Carousel (TanStack/Embla first)
- [ ] **M6** CLI + self-hosted Registry
- [ ] **M7** Form + Standard Schema cross-framework validation
- [ ] **M8** Figma token sync (Design Tokens standard / W3C DTCG format)

---

## Constraints & known tradeoffs

To avoid surprises, here's the honest part:

1. **Logic can't be 100% unified.** Styling, tokens, and variant recipes are shared; but a component's **interaction & accessibility logic must be implemented per framework** (Base UI / Reka / Bits / Kobalte are four different libraries). This is the inherent cost of multi-framework shadcn — PolyUI only minimizes it.

2. **Maintenance cost is N×.** Each "non-engine-driven" component may need logic written up to 4 times. So advanced components **strongly prefer** engines like TanStack / Embla / Tiptap that ship multi-framework adapters.

3. **Frameworks differ in maturity.** Svelte 5 / Solid headless ecosystems are less complete than React's; some components may ship React/Vue first, others later.

4. **Not "compile once, generate four targets."** PolyUI is not a Mitosis-style "one source compiled to many frameworks" approach (that path has poor control over complex components). We choose **explicit per-framework adapters + maximally shared styling** — control first.

5. **Web Components route evaluated but not adopted.** It can be "truly cross-framework," but Shadow DOM conflicts with Tailwind utilities and SSR hydration, which contradicts the "shadcn + Tailwind" requirement — kept only as a fallback.

---

## Naming / License

- `PolyUI` is a development codename; verify npm scope `@polyui` and the GitHub org name before publishing.
- Suggested License: MIT.

---

<div align="center">
<sub>Built with TypeScript · TailwindCSS v4 · pnpm · Turborepo</sub>
</div>
