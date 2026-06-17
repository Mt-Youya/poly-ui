import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（Preview 渲染用） ────────────────────────────────────
import {
  PopoverBasic,
  PopoverPositioning,
  PopoverAlignment,
  PopoverWithForm,
  PopoverCustomWidth,
  PopoverDownloadProgress,
  PopoverDeleteConfirm,
  PopoverFeedback,
  PopoverFilter,
  PopoverSearchUsers,
  PopoverNotifications,
  PopoverAboutCard,
  PopoverSlideLeft,
  PopoverSlideBottom,
  PopoverZoomIn,
} from "./popover"

// ── ?raw 源文件字符串（代码展示用） ─────────────────────────────────
const popoverReactRaw = readDemoFile("popover/popover.tsx")
const popoverVueRaw = readDemoFile("popover/popover.vue.tsx")
const popoverSolidRaw = readDemoFile("popover/popover.solid.tsx")

// ── Svelte：直接导入字符串（Svelte 不支持 TSX）─────────────────────
import {
  PopoverBasic as SvelteBasic,
  PopoverPositioning as SveltePositioning,
  PopoverAlignment as SvelteAlignment,
  PopoverWithForm as SvelteWithForm,
  PopoverCustomWidth as SvelteCustomWidth,
  PopoverDownloadProgress as SvelteDownloadProgress,
  PopoverDeleteConfirm as SvelteDeleteConfirm,
  PopoverFeedback as SvelteFeedback,
  PopoverFilter as SvelteFilter,
  PopoverSearchUsers as SvelteSearchUsers,
  PopoverNotifications as SvelteNotifications,
  PopoverAboutCard as SvelteAboutCard,
  PopoverSlideLeft as SvelteSlideLeft,
  PopoverSlideBottom as SvelteSlideBottom,
  PopoverZoomIn as SvelteZoomIn,
} from "./popover.svelte"

// ── 按函数名提取各框架单函数代码 ────────────────────────────────────
const r = (fn: string) => extractExportFn(popoverReactRaw, fn)
const v = (fn: string) => extractExportFn(popoverVueRaw, fn)
const s = (fn: string) => extractExportFn(popoverSolidRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const popoverDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    descriptionKey: "pages.popover.usageDescription",
    component: PopoverBasic,
    code: { React: r("PopoverBasic"), Vue: v("PopoverBasic"), Svelte: SvelteBasic, Solid: s("PopoverBasic") },
  },
  {
    id: "positioning",
    title: "Positioning",
    descriptionKey: "pages.popover.positioningDescription",
    component: PopoverPositioning,
    code: {
      React: r("PopoverPositioning"),
      Vue: v("PopoverPositioning"),
      Svelte: SveltePositioning,
      Solid: s("PopoverPositioning"),
    },
  },
  {
    id: "alignment",
    title: "Alignment",
    component: PopoverAlignment,
    code: {
      React: r("PopoverAlignment"),
      Vue: v("PopoverAlignment"),
      Svelte: SvelteAlignment,
      Solid: s("PopoverAlignment"),
    },
  },
  {
    id: "with-form",
    title: "With Form",
    component: PopoverWithForm,
    code: {
      React: r("PopoverWithForm"),
      Vue: v("PopoverWithForm"),
      Svelte: SvelteWithForm,
      Solid: s("PopoverWithForm"),
    },
  },
  {
    id: "custom-width",
    title: "Custom Width",
    component: PopoverCustomWidth,
    code: {
      React: r("PopoverCustomWidth"),
      Vue: v("PopoverCustomWidth"),
      Svelte: SvelteCustomWidth,
      Solid: s("PopoverCustomWidth"),
    },
  },
  {
    id: "download-progress",
    title: "Download Progress",
    component: PopoverDownloadProgress,
    code: {
      React: r("PopoverDownloadProgress"),
      Vue: v("PopoverDownloadProgress"),
      Svelte: SvelteDownloadProgress,
      Solid: s("PopoverDownloadProgress"),
    },
  },
  {
    id: "delete-confirm",
    title: "Delete Confirm",
    component: PopoverDeleteConfirm,
    code: {
      React: r("PopoverDeleteConfirm"),
      Vue: v("PopoverDeleteConfirm"),
      Svelte: SvelteDeleteConfirm,
      Solid: s("PopoverDeleteConfirm"),
    },
  },
  {
    id: "feedback",
    title: "Feedback",
    component: PopoverFeedback,
    code: {
      React: r("PopoverFeedback"),
      Vue: v("PopoverFeedback"),
      Svelte: SvelteFeedback,
      Solid: s("PopoverFeedback"),
    },
  },
  {
    id: "filter",
    title: "Filter",
    component: PopoverFilter,
    code: { React: r("PopoverFilter"), Vue: v("PopoverFilter"), Svelte: SvelteFilter, Solid: s("PopoverFilter") },
  },
  {
    id: "search-users",
    title: "Search Users",
    component: PopoverSearchUsers,
    code: {
      React: r("PopoverSearchUsers"),
      Vue: v("PopoverSearchUsers"),
      Svelte: SvelteSearchUsers,
      Solid: s("PopoverSearchUsers"),
    },
  },
  {
    id: "notifications",
    title: "Notifications",
    component: PopoverNotifications,
    code: {
      React: r("PopoverNotifications"),
      Vue: v("PopoverNotifications"),
      Svelte: SvelteNotifications,
      Solid: s("PopoverNotifications"),
    },
  },
  {
    id: "about-card",
    title: "About Card",
    component: PopoverAboutCard,
    code: {
      React: r("PopoverAboutCard"),
      Vue: v("PopoverAboutCard"),
      Svelte: SvelteAboutCard,
      Solid: s("PopoverAboutCard"),
    },
  },
  {
    id: "slide-left",
    title: "Slide-in from Left",
    component: PopoverSlideLeft,
    code: {
      React: r("PopoverSlideLeft"),
      Vue: v("PopoverSlideLeft"),
      Svelte: SvelteSlideLeft,
      Solid: s("PopoverSlideLeft"),
    },
  },
  {
    id: "slide-bottom",
    title: "Slide-in from Bottom",
    component: PopoverSlideBottom,
    code: {
      React: r("PopoverSlideBottom"),
      Vue: v("PopoverSlideBottom"),
      Svelte: SvelteSlideBottom,
      Solid: s("PopoverSlideBottom"),
    },
  },
  {
    id: "zoom-in",
    title: "Zoom In",
    component: PopoverZoomIn,
    code: { React: r("PopoverZoomIn"), Vue: v("PopoverZoomIn"), Svelte: SvelteZoomIn, Solid: s("PopoverZoomIn") },
  },
]
