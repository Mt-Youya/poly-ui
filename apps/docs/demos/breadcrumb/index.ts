import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（用于 Preview 渲染） ─────────────────────────────────
import {
  BreadcrumbBasic,
  BreadcrumbSlashSeparator,
  BreadcrumbIconItems,
  BreadcrumbDotSeparator,
  BreadcrumbBadgeStyle,
  BreadcrumbWithEllipsis,
  BreadcrumbWithDropdown,
  BreadcrumbOutlineContainer,
} from "./breadcrumb"

// ── ?raw 源码字符串（用于 React / Solid tab 按 region 切片） ────────
const breadcrumbReactRaw = readDemoFile("breadcrumb/breadcrumb.tsx")
const breadcrumbSolidRaw = readDemoFile("breadcrumb/breadcrumb.solid.tsx")

// ── Vue TSX ?raw 源码字符串 ──────────────────────────────────────────
const breadcrumbVueRaw = readDemoFile("breadcrumb/breadcrumb.vue.tsx")
import {
  BreadcrumbBasic as SvelteBasic,
  BreadcrumbSlashSeparator as SvelteSlashSeparator,
  BreadcrumbIconItems as SvelteIconItems,
  BreadcrumbDotSeparator as SvelteDotSeparator,
  BreadcrumbBadgeStyle as SvelteBadgeStyle,
  BreadcrumbWithEllipsis as SvelteWithEllipsis,
  BreadcrumbWithDropdown as SvelteWithDropdown,
  BreadcrumbOutlineContainer as SvelteOutlineContainer,
} from "./breadcrumb.svelte"

// ── 预提取 React / Solid / Vue 各 region ────────────────────────────
const r = (fn: string) => extractExportFn(breadcrumbReactRaw, fn)
const s = (fn: string) => extractExportFn(breadcrumbSolidRaw, fn)
const v = (fn: string) => extractExportFn(breadcrumbVueRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const breadcrumbDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    descriptionKey: "pages.breadcrumb.usageDescription",
    component: BreadcrumbBasic,
    code: { React: r("BreadcrumbBasic"), Vue: v("BreadcrumbBasic"), Svelte: SvelteBasic, Solid: s("BreadcrumbBasic") },
  },
  {
    id: "slash-separator",
    title: "Slash Separator",
    component: BreadcrumbSlashSeparator,
    code: {
      React: r("BreadcrumbSlashSeparator"),
      Vue: v("BreadcrumbSlashSeparator"),
      Svelte: SvelteSlashSeparator,
      Solid: s("BreadcrumbSlashSeparator"),
    },
  },
  {
    id: "icon-items",
    title: "Icon Items",
    component: BreadcrumbIconItems,
    code: {
      React: r("BreadcrumbIconItems"),
      Vue: v("BreadcrumbIconItems"),
      Svelte: SvelteIconItems,
      Solid: s("BreadcrumbIconItems"),
    },
  },
  {
    id: "dot-separator",
    title: "Dot Separator",
    component: BreadcrumbDotSeparator,
    code: {
      React: r("BreadcrumbDotSeparator"),
      Vue: v("BreadcrumbDotSeparator"),
      Svelte: SvelteDotSeparator,
      Solid: s("BreadcrumbDotSeparator"),
    },
  },
  {
    id: "badge-style",
    title: "Badge Style",
    component: BreadcrumbBadgeStyle,
    code: {
      React: r("BreadcrumbBadgeStyle"),
      Vue: v("BreadcrumbBadgeStyle"),
      Svelte: SvelteBadgeStyle,
      Solid: s("BreadcrumbBadgeStyle"),
    },
  },
  {
    id: "with-ellipsis",
    title: "With Ellipsis",
    descriptionKey: "pages.breadcrumb.withEllipsisDescription",
    component: BreadcrumbWithEllipsis,
    code: {
      React: r("BreadcrumbWithEllipsis"),
      Vue: v("BreadcrumbWithEllipsis"),
      Svelte: SvelteWithEllipsis,
      Solid: s("BreadcrumbWithEllipsis"),
    },
  },
  {
    id: "with-dropdown",
    title: "With Dropdown",
    component: BreadcrumbWithDropdown,
    code: {
      React: r("BreadcrumbWithDropdown"),
      Vue: v("BreadcrumbWithDropdown"),
      Svelte: SvelteWithDropdown,
      Solid: s("BreadcrumbWithDropdown"),
    },
  },
  {
    id: "outline-container",
    title: "Outline Container",
    component: BreadcrumbOutlineContainer,
    code: {
      React: r("BreadcrumbOutlineContainer"),
      Vue: v("BreadcrumbOutlineContainer"),
      Svelte: SvelteOutlineContainer,
      Solid: s("BreadcrumbOutlineContainer"),
    },
  },
]
