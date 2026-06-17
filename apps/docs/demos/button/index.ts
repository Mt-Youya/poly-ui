import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（Preview 渲染用） ────────────────────────────────────
import {
  ButtonVariants,
  ButtonSizes,
  ButtonIcons,
  ButtonLoading,
  ButtonBadge,
  ButtonGroup,
  ButtonSemantic,
  ButtonGradient,
  ButtonIconOnly,
  ButtonShapes,
  ButtonHover,
  ButtonDashed,
  ButtonSocial,
  ButtonDisabled,
  ButtonSpecial,
  ButtonAsChild,
} from "./button"

// ── ?raw 源文件字符串（代码展示用） ─────────────────────────────────
const buttonReactRaw = readDemoFile("button/button.tsx")
const buttonVueRaw = readDemoFile("button/button.vue.tsx")
const buttonSolidRaw = readDemoFile("button/button.solid.tsx")
// asChild 示例需要独立文件（主文件里的版本无 asChild 以避免 TS 类型问题）
const buttonAsChildRaw = readDemoFile("button/button-as-child.tsx")

// ── Svelte：直接导入字符串（Svelte 不支持 TSX）─────────────────────
import {
  ButtonVariants as SvelteVariants,
  ButtonSizes as SvelteSizes,
  ButtonIcons as SvelteIcons,
  ButtonLoading as SvelteLoading,
  ButtonBadge as SvelteBadge,
  ButtonGroup as SvelteGroup,
  ButtonSemantic as SvelteSemantic,
  ButtonGradient as SvelteGradient,
  ButtonIconOnly as SvelteIconOnly,
  ButtonShapes as SvelteShapes,
  ButtonHover as SvelteHover,
  ButtonDashed as SvelteDashed,
  ButtonSocial as SvelteSocial,
  ButtonDisabled as SvelteDisabled,
  ButtonSpecial as SvelteSpecial,
  ButtonAsChild as SvelteAsChild,
} from "./button.svelte"

// ── 按函数名提取各框架单函数代码 ────────────────────────────────────
const r = (fn: string) => extractExportFn(buttonReactRaw, fn)
const v = (fn: string) => extractExportFn(buttonVueRaw, fn)
const s = (fn: string) => extractExportFn(buttonSolidRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const buttonDemos: DemoConfig[] = [
  {
    id: "variants",
    title: "Variants",
    descriptionKey: "pages.button.variantsDescription",
    component: ButtonVariants,
    code: { React: r("ButtonVariants"), Vue: v("ButtonVariants"), Svelte: SvelteVariants, Solid: s("ButtonVariants") },
  },
  {
    id: "sizes",
    title: "Sizes",
    descriptionKey: "pages.button.sizesDescription",
    component: ButtonSizes,
    code: { React: r("ButtonSizes"), Vue: v("ButtonSizes"), Svelte: SvelteSizes, Solid: s("ButtonSizes") },
  },
  {
    id: "icons",
    title: "With Icons",
    component: ButtonIcons,
    code: { React: r("ButtonIcons"), Vue: v("ButtonIcons"), Svelte: SvelteIcons, Solid: s("ButtonIcons") },
  },
  {
    id: "loading",
    title: "Loading",
    descriptionKey: "pages.button.loadingDescription",
    component: ButtonLoading,
    code: { React: r("ButtonLoading"), Vue: v("ButtonLoading"), Svelte: SvelteLoading, Solid: s("ButtonLoading") },
  },
  {
    id: "badge",
    title: "With Badge",
    component: ButtonBadge,
    code: { React: r("ButtonBadge"), Vue: v("ButtonBadge"), Svelte: SvelteBadge, Solid: s("ButtonBadge") },
  },
  {
    id: "group",
    title: "Button Group",
    component: ButtonGroup,
    code: { React: r("ButtonGroup"), Vue: v("ButtonGroup"), Svelte: SvelteGroup, Solid: s("ButtonGroup") },
  },
  {
    id: "semantic",
    title: "Semantic Colors",
    component: ButtonSemantic,
    code: { React: r("ButtonSemantic"), Vue: v("ButtonSemantic"), Svelte: SvelteSemantic, Solid: s("ButtonSemantic") },
  },
  {
    id: "gradient",
    title: "Gradient",
    component: ButtonGradient,
    code: { React: r("ButtonGradient"), Vue: v("ButtonGradient"), Svelte: SvelteGradient, Solid: s("ButtonGradient") },
  },
  {
    id: "icon-only",
    title: "Icon Only",
    component: ButtonIconOnly,
    code: { React: r("ButtonIconOnly"), Vue: v("ButtonIconOnly"), Svelte: SvelteIconOnly, Solid: s("ButtonIconOnly") },
  },
  {
    id: "shapes",
    title: "Shapes",
    component: ButtonShapes,
    code: { React: r("ButtonShapes"), Vue: v("ButtonShapes"), Svelte: SvelteShapes, Solid: s("ButtonShapes") },
  },
  {
    id: "hover",
    title: "Hover Effects",
    component: ButtonHover,
    code: { React: r("ButtonHover"), Vue: v("ButtonHover"), Svelte: SvelteHover, Solid: s("ButtonHover") },
  },
  {
    id: "dashed",
    title: "Outline Dashed",
    component: ButtonDashed,
    code: { React: r("ButtonDashed"), Vue: v("ButtonDashed"), Svelte: SvelteDashed, Solid: s("ButtonDashed") },
  },
  {
    id: "social",
    title: "Social Login",
    component: ButtonSocial,
    code: { React: r("ButtonSocial"), Vue: v("ButtonSocial"), Svelte: SvelteSocial, Solid: s("ButtonSocial") },
  },
  {
    id: "disabled",
    title: "Disabled",
    component: ButtonDisabled,
    code: { React: r("ButtonDisabled"), Vue: v("ButtonDisabled"), Svelte: SvelteDisabled, Solid: s("ButtonDisabled") },
  },
  {
    id: "special",
    title: "Special",
    component: ButtonSpecial,
    code: { React: r("ButtonSpecial"), Vue: v("ButtonSpecial"), Svelte: SvelteSpecial, Solid: s("ButtonSpecial") },
  },
  {
    id: "as-child",
    title: "As Child",
    descriptionKey: "pages.button.asChildDescription",
    component: ButtonAsChild,
    code: {
      // 用独立 snippet 文件（含 asChild），绕过主 button.tsx 的 TS 类型限制
      React: extractExportFn(buttonAsChildRaw, "ButtonAsChild"),
      Vue: v("ButtonAsChild"),
      Svelte: SvelteAsChild,
      Solid: s("ButtonAsChild"),
    },
  },
]
