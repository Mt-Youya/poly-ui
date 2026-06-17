import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（用于 Preview 渲染） ─────────────────────────────────
import {
  CollapsibleBasic,
  CollapsibleFileTree,
  CollapsibleList,
  CollapsibleProfiles,
  CollapsibleFilter,
  CollapsibleFAQ,
  CollapsibleCard,
  CollapsibleNestedMenu,
  CollapsibleCheckout,
  CollapsibleAnimated,
} from "./collapsible"

// ── ?raw 源码字符串（用于 React / Solid tab 按 region 切片） ────────
const collapsibleReactRaw = readDemoFile("collapsible/collapsible.tsx")
const collapsibleSolidRaw = readDemoFile("collapsible/collapsible.solid.tsx")

// ── Vue TSX ?raw 源码字符串 ──────────────────────────────────────────
const collapsibleVueRaw = readDemoFile("collapsible/collapsible.vue.tsx")
import {
  CollapsibleBasic as SvelteBasic,
  CollapsibleFileTree as SvelteFileTree,
  CollapsibleList as SvelteList,
  CollapsibleProfiles as SvelteProfiles,
  CollapsibleFilter as SvelteFilter,
  CollapsibleFAQ as SvelteFAQ,
  CollapsibleCard as SvelteCard,
  CollapsibleNestedMenu as SvelteNestedMenu,
  CollapsibleCheckout as SvelteCheckout,
  CollapsibleAnimated as SvelteAnimated,
} from "./collapsible.svelte"

// ── 预提取 React / Vue / Solid 各 region ────────────────────────────
const r = (fn: string) => extractExportFn(collapsibleReactRaw, fn)
const v = (fn: string) => extractExportFn(collapsibleVueRaw, fn)
const s = (fn: string) => extractExportFn(collapsibleSolidRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const collapsibleDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: CollapsibleBasic,
    code: {
      React: r("CollapsibleBasic"),
      Vue: v("CollapsibleBasic"),
      Svelte: SvelteBasic,
      Solid: s("CollapsibleBasic"),
    },
  },
  {
    id: "file-tree",
    title: "File Tree",
    component: CollapsibleFileTree,
    code: {
      React: r("CollapsibleFileTree"),
      Vue: v("CollapsibleFileTree"),
      Svelte: SvelteFileTree,
      Solid: s("CollapsibleFileTree"),
    },
  },
  {
    id: "show-more",
    title: "Show More List",
    component: CollapsibleList,
    code: {
      React: r("CollapsibleShowMore"),
      Vue: v("CollapsibleList"),
      Svelte: SvelteList,
      Solid: s("CollapsibleShowMore"),
    },
  },
  {
    id: "profiles",
    title: "Profile Expandable",
    component: CollapsibleProfiles,
    code: {
      React: r("CollapsibleProfiles"),
      Vue: v("CollapsibleProfiles"),
      Svelte: SvelteProfiles,
      Solid: s("CollapsibleProfiles"),
    },
  },
  {
    id: "filter",
    title: "Filter Panel",
    component: CollapsibleFilter,
    code: {
      React: r("CollapsibleFilter"),
      Vue: v("CollapsibleFilter"),
      Svelte: SvelteFilter,
      Solid: s("CollapsibleFilter"),
    },
  },
  {
    id: "faq",
    title: "FAQ (Controlled)",
    component: CollapsibleFAQ,
    code: { React: r("CollapsibleFaq"), Vue: v("CollapsibleFAQ"), Svelte: SvelteFAQ, Solid: s("CollapsibleFaq") },
  },
  {
    id: "card",
    title: "Card Collapsible",
    component: CollapsibleCard,
    code: { React: r("CollapsibleCard"), Vue: v("CollapsibleCard"), Svelte: SvelteCard, Solid: s("CollapsibleCard") },
  },
  {
    id: "nested-menu",
    title: "Nested Menu",
    component: CollapsibleNestedMenu,
    code: {
      React: r("CollapsibleNestedMenu"),
      Vue: v("CollapsibleNestedMenu"),
      Svelte: SvelteNestedMenu,
      Solid: s("CollapsibleNestedMenu"),
    },
  },
  {
    id: "checkout",
    title: "Checkout Steps",
    component: CollapsibleCheckout,
    code: {
      React: r("CollapsibleCheckout"),
      Vue: v("CollapsibleCheckout"),
      Svelte: SvelteCheckout,
      Solid: s("CollapsibleCheckout"),
    },
  },
  {
    id: "animated",
    title: "Animated",
    component: CollapsibleAnimated,
    code: {
      React: r("CollapsibleAnimated"),
      Vue: v("CollapsibleAnimated"),
      Svelte: SvelteAnimated,
      Solid: s("CollapsibleAnimated"),
    },
  },
]
