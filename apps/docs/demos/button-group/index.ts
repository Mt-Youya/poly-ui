import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（用于 Preview 渲染） ─────────────────────────────────
import {
  ButtonGroupBasic,
  ButtonGroupDownload,
  ButtonGroupLike,
  ButtonGroupToolbar,
  ButtonGroupRounded,
  ButtonGroupSocial,
  ButtonGroupZoom,
  ButtonGroupNumber,
  ButtonGroupPreview,
  ButtonGroupActions,
  ButtonGroupFlip,
  ButtonGroupDropdownMerge,
  ButtonGroupGhostNav,
  ButtonGroupMailActions,
  ButtonGroupReveal,
  ButtonGroupPrevNext,
  ButtonGroupShine,
} from "./button-group"

// ── ?raw 源码字符串（用于 React / Solid tab 按 region 切片） ────────
const buttonGroupReactRaw = readDemoFile("button-group/button-group.tsx")
const buttonGroupSolidRaw = readDemoFile("button-group/button-group.solid.tsx")

// ── Vue TSX ?raw 源码字符串（用于 Vue tab 按 region 切片） ──────────
const buttonGroupVueRaw = readDemoFile("button-group/button-group.vue.tsx")
import {
  ButtonGroupBasic as SvelteBasic,
  ButtonGroupDownload as SvelteDownload,
  ButtonGroupLike as SvelteLike,
  ButtonGroupToolbar as SvelteToolbar,
  ButtonGroupRounded as SvelteRounded,
  ButtonGroupSocial as SvelteSocial,
  ButtonGroupZoom as SvelteZoom,
  ButtonGroupNumber as SvelteNumber,
  ButtonGroupPreview as SveltePreview,
  ButtonGroupActions as SvelteActions,
  ButtonGroupFlip as SvelteFlip,
  ButtonGroupDropdownMerge as SvelteDropdownMerge,
  ButtonGroupGhostNav as SvelteGhostNav,
  ButtonGroupMailActions as SvelteMailActions,
  ButtonGroupReveal as SvelteReveal,
  ButtonGroupPrevNext as SveltePrevNext,
  ButtonGroupShine as SvelteShine,
} from "./button-group.svelte"

// ── 预提取 React / Solid / Vue 各 region ────────────────────────────
const r = (fn: string) => extractExportFn(buttonGroupReactRaw, fn)
const s = (fn: string) => extractExportFn(buttonGroupSolidRaw, fn)
const v = (fn: string) => extractExportFn(buttonGroupVueRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const buttonGroupDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: ButtonGroupBasic,
    code: {
      React: r("ButtonGroupBasic"),
      Vue: v("ButtonGroupBasic"),
      Svelte: SvelteBasic,
      Solid: s("ButtonGroupBasic"),
    },
  },
  {
    id: "download",
    title: "Download",
    component: ButtonGroupDownload,
    code: {
      React: r("ButtonGroupDownload"),
      Vue: v("ButtonGroupDownload"),
      Svelte: SvelteDownload,
      Solid: s("ButtonGroupDownload"),
    },
  },
  {
    id: "like",
    title: "Like Toggle",
    component: ButtonGroupLike,
    code: {
      React: r("ButtonGroupLike"),
      Vue: v("ButtonGroupLike"),
      Svelte: SvelteLike,
      Solid: s("ButtonGroupLike"),
    },
  },
  {
    id: "toolbar",
    title: "Toolbar",
    component: ButtonGroupToolbar,
    code: {
      React: r("ButtonGroupToolbar"),
      Vue: v("ButtonGroupToolbar"),
      Svelte: SvelteToolbar,
      Solid: s("ButtonGroupToolbar"),
    },
  },
  {
    id: "rounded",
    title: "Rounded Player",
    component: ButtonGroupRounded,
    code: {
      React: r("ButtonGroupRounded"),
      Vue: v("ButtonGroupRounded"),
      Svelte: SvelteRounded,
      Solid: s("ButtonGroupRounded"),
    },
  },
  {
    id: "social",
    title: "Social Links",
    component: ButtonGroupSocial,
    code: {
      React: r("ButtonGroupSocial"),
      Vue: v("ButtonGroupSocial"),
      Svelte: SvelteSocial,
      Solid: s("ButtonGroupSocial"),
    },
  },
  {
    id: "zoom",
    title: "Zoom Control",
    component: ButtonGroupZoom,
    code: {
      React: r("ButtonGroupZoom"),
      Vue: v("ButtonGroupZoom"),
      Svelte: SvelteZoom,
      Solid: s("ButtonGroupZoom"),
    },
  },
  {
    id: "number",
    title: "Number Stepper",
    component: ButtonGroupNumber,
    code: {
      React: r("ButtonGroupNumber"),
      Vue: v("ButtonGroupNumber"),
      Svelte: SvelteNumber,
      Solid: s("ButtonGroupNumber"),
    },
  },
  {
    id: "preview",
    title: "Preview Link",
    component: ButtonGroupPreview,
    code: {
      React: r("ButtonGroupPreview"),
      Vue: v("ButtonGroupPreview"),
      Svelte: SveltePreview,
      Solid: s("ButtonGroupPreview"),
    },
  },
  {
    id: "actions",
    title: "Edit / Duplicate / Delete",
    component: ButtonGroupActions,
    code: {
      React: r("ButtonGroupActions"),
      Vue: v("ButtonGroupActions"),
      Svelte: SvelteActions,
      Solid: s("ButtonGroupActions"),
    },
  },
  {
    id: "flip",
    title: "Flip Controls",
    component: ButtonGroupFlip,
    code: {
      React: r("ButtonGroupFlip"),
      Vue: v("ButtonGroupFlip"),
      Svelte: SvelteFlip,
      Solid: s("ButtonGroupFlip"),
    },
  },
  {
    id: "dropdown-merge",
    title: "Dropdown Merge",
    component: ButtonGroupDropdownMerge,
    code: {
      React: r("ButtonGroupDropdownMerge"),
      Vue: v("ButtonGroupDropdownMerge"),
      Svelte: SvelteDropdownMerge,
      Solid: s("ButtonGroupDropdownMerge"),
    },
  },
  {
    id: "ghost-nav",
    title: "Ghost Navigation",
    component: ButtonGroupGhostNav,
    code: {
      React: r("ButtonGroupGhostNav"),
      Vue: v("ButtonGroupGhostNav"),
      Svelte: SvelteGhostNav,
      Solid: s("ButtonGroupGhostNav"),
    },
  },
  {
    id: "mail-actions",
    title: "Mail Actions",
    component: ButtonGroupMailActions,
    code: {
      React: r("ButtonGroupMailActions"),
      Vue: v("ButtonGroupMailActions"),
      Svelte: SvelteMailActions,
      Solid: s("ButtonGroupMailActions"),
    },
  },
  {
    id: "reveal",
    title: "Hover Reveal",
    component: ButtonGroupReveal,
    code: {
      React: r("ButtonGroupReveal"),
      Vue: v("ButtonGroupReveal"),
      Svelte: SvelteReveal,
      Solid: s("ButtonGroupReveal"),
    },
  },
  {
    id: "prev-next",
    title: "Previous / Next",
    component: ButtonGroupPrevNext,
    code: {
      React: r("ButtonGroupPrevNext"),
      Vue: v("ButtonGroupPrevNext"),
      Svelte: SveltePrevNext,
      Solid: s("ButtonGroupPrevNext"),
    },
  },
  {
    id: "shine",
    title: "Shine Effect",
    component: ButtonGroupShine,
    code: {
      React: r("ButtonGroupShine"),
      Vue: v("ButtonGroupShine"),
      Svelte: SvelteShine,
      Solid: s("ButtonGroupShine"),
    },
  },
]
