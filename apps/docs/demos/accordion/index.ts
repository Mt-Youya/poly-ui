import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（用于 Preview 渲染） ─────────────────────────────────
import {
  AccordionBasic,
  AccordionSplit,
  AccordionWithIcon,
  AccordionPlusIcon,
  AccordionIconSubtitle,
  AccordionActiveHighlight,
  AccordionWithAvatar,
  AccordionOutlineSeparated,
  AccordionBox,
  AccordionTabs,
  AccordionTabsOutline,
  AccordionWithMedia,
  AccordionFilledHeader,
  AccordionMultilevel,
  AccordionMultilevelPlus,
} from "./accordion"

// ── ?raw 源码字符串（用于 React / Solid tab 按 region 切片） ────────
const accordionReactRaw = readDemoFile("accordion/accordion.tsx")
const accordionSolidRaw = readDemoFile("accordion/accordion.solid.tsx")
const accordionVueRaw = readDemoFile("accordion/accordion.vue.tsx")

// ── Vue / Svelte SFC 字符串（直接导入，无需 ?raw） ──────────────────
import {
  AccordionBasic as SvelteBasic,
  AccordionSplit as SvelteSplit,
  AccordionWithIcon as SvelteWithIcon,
  AccordionPlusIcon as SveltePlusIcon,
  AccordionIconSubtitle as SvelteIconSubtitle,
  AccordionActiveHighlight as SvelteActiveHighlight,
  AccordionWithAvatar as SvelteWithAvatar,
  AccordionOutlineSeparated as SvelteOutlineSeparated,
  AccordionBox as SvelteBox,
  AccordionTabs as SvelteTabs,
  AccordionTabsOutline as SvelteTabsOutline,
  AccordionWithMedia as SvelteWithMedia,
  AccordionFilledHeader as SvelteFilledHeader,
  AccordionMultilevel as SvelteMultilevel,
  AccordionMultilevelPlus as SvelteMultilevelPlus,
} from "./accordion.svelte"

// ── 预提取 React / Solid 各 region ──────────────────────────────────
const r = (fn: string) => extractExportFn(accordionReactRaw, fn)
const s = (fn: string) => extractExportFn(accordionSolidRaw, fn)
const v = (fn: string) => extractExportFn(accordionVueRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const accordionDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: AccordionBasic,
    code: { React: r("AccordionBasic"), Vue: v("AccordionBasic"), Svelte: SvelteBasic, Solid: s("AccordionBasic") },
  },
  {
    id: "split",
    title: "Split",
    component: AccordionSplit,
    code: { React: r("AccordionSplit"), Vue: v("AccordionSplit"), Svelte: SvelteSplit, Solid: s("AccordionSplit") },
  },
  {
    id: "with-icon",
    title: "With Icon",
    component: AccordionWithIcon,
    code: {
      React: r("AccordionWithIcon"),
      Vue: v("AccordionWithIcon"),
      Svelte: SvelteWithIcon,
      Solid: s("AccordionWithIcon"),
    },
  },
  {
    id: "plus-icon",
    title: "Plus Icon Trigger",
    component: AccordionPlusIcon,
    code: {
      React: r("AccordionPlusIcon"),
      Vue: v("AccordionPlusIcon"),
      Svelte: SveltePlusIcon,
      Solid: s("AccordionPlusIcon"),
    },
  },
  {
    id: "icon-subtitle",
    title: "Icon + Subtitle",
    component: AccordionIconSubtitle,
    code: {
      React: r("AccordionIconSubtitle"),
      Vue: v("AccordionIconSubtitle"),
      Svelte: SvelteIconSubtitle,
      Solid: s("AccordionIconSubtitle"),
    },
  },
  {
    id: "active-highlight",
    title: "Active Highlight",
    component: AccordionActiveHighlight,
    code: {
      React: r("AccordionActiveHighlight"),
      Vue: v("AccordionActiveHighlight"),
      Svelte: SvelteActiveHighlight,
      Solid: s("AccordionActiveHighlight"),
    },
  },
  {
    id: "with-avatar",
    title: "With Avatar",
    component: AccordionWithAvatar,
    code: {
      React: r("AccordionWithAvatar"),
      Vue: v("AccordionWithAvatar"),
      Svelte: SvelteWithAvatar,
      Solid: s("AccordionWithAvatar"),
    },
  },
  {
    id: "outline-separated",
    title: "Outline Separated",
    component: AccordionOutlineSeparated,
    code: {
      React: r("AccordionOutlineSeparated"),
      Vue: v("AccordionOutlineSeparated"),
      Svelte: SvelteOutlineSeparated,
      Solid: s("AccordionOutlineSeparated"),
    },
  },
  {
    id: "box",
    title: "Box",
    component: AccordionBox,
    code: { React: r("AccordionBox"), Vue: v("AccordionBox"), Svelte: SvelteBox, Solid: s("AccordionBox") },
  },
  {
    id: "tabs",
    title: "Tabs",
    component: AccordionTabs,
    code: { React: r("AccordionTabs"), Vue: v("AccordionTabs"), Svelte: SvelteTabs, Solid: s("AccordionTabs") },
  },
  {
    id: "tabs-outline",
    title: "Tabs Outline",
    component: AccordionTabsOutline,
    code: {
      React: r("AccordionTabsOutline"),
      Vue: v("AccordionTabsOutline"),
      Svelte: SvelteTabsOutline,
      Solid: s("AccordionTabsOutline"),
    },
  },
  {
    id: "with-media",
    title: "With Media",
    component: AccordionWithMedia,
    code: {
      React: r("AccordionWithMedia"),
      Vue: v("AccordionWithMedia"),
      Svelte: SvelteWithMedia,
      Solid: s("AccordionWithMedia"),
    },
  },
  {
    id: "filled-header",
    title: "Filled Header",
    component: AccordionFilledHeader,
    code: {
      React: r("AccordionFilledHeader"),
      Vue: v("AccordionFilledHeader"),
      Svelte: SvelteFilledHeader,
      Solid: s("AccordionFilledHeader"),
    },
  },
  {
    id: "multilevel",
    title: "Multilevel",
    component: AccordionMultilevel,
    code: {
      React: r("AccordionMultilevel"),
      Vue: v("AccordionMultilevel"),
      Svelte: SvelteMultilevel,
      Solid: s("AccordionMultilevel"),
    },
  },
  {
    id: "multilevel-plus",
    title: "Multilevel Plus",
    component: AccordionMultilevelPlus,
    code: {
      React: r("AccordionMultilevelPlus"),
      Vue: v("AccordionMultilevelPlus"),
      Svelte: SvelteMultilevelPlus,
      Solid: s("AccordionMultilevelPlus"),
    },
  },
]
