import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（Preview 渲染用） ────────────────────────────────────
import {
  TooltipDefault,
  TooltipError,
  TooltipWithIcon,
  TooltipRichContent,
  TooltipDirections,
  TooltipRounded,
  TooltipWithAvatar,
  TooltipWithBadge,
} from "./tooltip"

// ── ?raw 源文件字符串（代码展示用） ─────────────────────────────────
const tooltipReactRaw = readDemoFile("tooltip/tooltip.tsx")
const tooltipVueRaw = readDemoFile("tooltip/tooltip.vue.tsx")
const tooltipSolidRaw = readDemoFile("tooltip/tooltip.solid.tsx")

// ── Svelte：直接导入字符串（Svelte 不支持 TSX）─────────────────────
import {
  TooltipDefault as SvelteDefault,
  TooltipError as SvelteError,
  TooltipWithIcon as SvelteWithIcon,
  TooltipRichContent as SvelteRichContent,
  TooltipDirections as SvelteDirections,
  TooltipRounded as SvelteRounded,
  TooltipWithAvatar as SvelteWithAvatar,
  TooltipWithBadge as SvelteWithBadge,
} from "./tooltip.svelte"

// ── 按函数名提取各框架单函数代码 ────────────────────────────────────
const r = (fn: string) => extractExportFn(tooltipReactRaw, fn)
const v = (fn: string) => extractExportFn(tooltipVueRaw, fn)
const s = (fn: string) => extractExportFn(tooltipSolidRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const tooltipDemos: DemoConfig[] = [
  {
    id: "default",
    title: "Default",
    component: TooltipDefault,
    code: { React: r("TooltipDefault"), Vue: v("TooltipDefault"), Svelte: SvelteDefault, Solid: s("TooltipDefault") },
  },
  {
    id: "error",
    title: "Error",
    component: TooltipError,
    code: { React: r("TooltipError"), Vue: v("TooltipError"), Svelte: SvelteError, Solid: s("TooltipError") },
  },
  {
    id: "with-icon",
    title: "With Icon",
    component: TooltipWithIcon,
    code: {
      React: r("TooltipWithIcon"),
      Vue: v("TooltipWithIcon"),
      Svelte: SvelteWithIcon,
      Solid: s("TooltipWithIcon"),
    },
  },
  {
    id: "rich-content",
    title: "Rich Content",
    component: TooltipRichContent,
    code: {
      React: r("TooltipRichContent"),
      Vue: v("TooltipRichContent"),
      Svelte: SvelteRichContent,
      Solid: s("TooltipRichContent"),
    },
  },
  {
    id: "directions",
    title: "Directions",
    component: TooltipDirections,
    code: {
      React: r("TooltipDirections"),
      Vue: v("TooltipDirections"),
      Svelte: SvelteDirections,
      Solid: s("TooltipDirections"),
    },
  },
  {
    id: "rounded",
    title: "Rounded",
    component: TooltipRounded,
    code: { React: r("TooltipRounded"), Vue: v("TooltipRounded"), Svelte: SvelteRounded, Solid: s("TooltipRounded") },
  },
  {
    id: "with-avatar",
    title: "With Avatar",
    component: TooltipWithAvatar,
    code: {
      React: r("TooltipWithAvatar"),
      Vue: v("TooltipWithAvatar"),
      Svelte: SvelteWithAvatar,
      Solid: s("TooltipWithAvatar"),
    },
  },
  {
    id: "with-badge",
    title: "With Badge",
    component: TooltipWithBadge,
    code: {
      React: r("TooltipWithBadge"),
      Vue: v("TooltipWithBadge"),
      Svelte: SvelteWithBadge,
      Solid: s("TooltipWithBadge"),
    },
  },
]
