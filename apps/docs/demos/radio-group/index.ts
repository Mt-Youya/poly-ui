import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（Preview 渲染用） ────────────────────────────────────
import {
  RadioGroupUsage,
  RadioGroupDisabled,
  RadioGroupDefault,
  RadioGroupHorizontal,
  RadioGroupColors,
  RadioGroupSizes,
  RadioGroupDashed,
  RadioGroupSolid,
  RadioGroupDescription,
  RadioGroupChip,
  RadioGroupListGroup,
  RadioGroupSplitListGroup,
  RadioGroupCardRadio,
  RadioGroupCardRadioWithBorder,
  RadioGroupCardVertical,
} from "./radio-group"

// ── ?raw 源文件字符串（代码展示用） ─────────────────────────────────
const radioGroupReactRaw = readDemoFile("radio-group/radio-group.tsx")
const radioGroupVueRaw = readDemoFile("radio-group/radio-group.vue.tsx")
const radioGroupSolidRaw = readDemoFile("radio-group/radio-group.solid.tsx")
import {
  RadioGroupDefault as SvelteDefault,
  RadioGroupHorizontal as SvelteHorizontal,
  RadioGroupUsage as SvelteUsage,
  RadioGroupDisabled as SvelteDisabled,
  RadioGroupColors as SvelteColors,
  RadioGroupSizes as SvelteSizes,
  RadioGroupDashed as SvelteDashed,
  RadioGroupSolid as SvelteSolid,
  RadioGroupDescription as SvelteDescription,
  RadioGroupChip as SvelteChip,
  RadioGroupListGroup as SvelteListGroup,
  RadioGroupSplitListGroup as SvelteSplitListGroup,
  RadioGroupCardRadio as SvelteCardRadio,
  RadioGroupCardRadioWithBorder as SvelteCardRadioWithBorder,
  RadioGroupCardVertical as SvelteCardVertical,
} from "./radio-group.svelte"

// ── 按函数名提取各框架单函数代码 ────────────────────────────────────
const r = (fn: string) => extractExportFn(radioGroupReactRaw, fn)
const v = (fn: string) => extractExportFn(radioGroupVueRaw, fn)
const s = (fn: string) => extractExportFn(radioGroupSolidRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const radioGroupDemos: DemoConfig[] = [
  {
    id: "usage",
    title: "Usage",
    component: RadioGroupUsage,
    code: {
      React: r("RadioGroupUsage"),
      Vue: v("RadioGroupUsage"),
      Svelte: SvelteUsage,
      Solid: s("RadioGroupUsage"),
    },
  },
  {
    id: "disabled",
    title: "Disabled",
    component: RadioGroupDisabled,
    code: {
      React: r("RadioGroupDisabled"),
      Vue: v("RadioGroupDisabled"),
      Svelte: SvelteDisabled,
      Solid: s("RadioGroupDisabled"),
    },
  },
  {
    id: "default",
    title: "Default",
    component: RadioGroupDefault,
    code: {
      React: r("RadioGroupDefault"),
      Vue: v("RadioGroupDefault"),
      Svelte: SvelteDefault,
      Solid: s("RadioGroupDefault"),
    },
  },
  {
    id: "horizontal",
    title: "Horizontal",
    component: RadioGroupHorizontal,
    code: {
      React: r("RadioGroupHorizontal"),
      Vue: v("RadioGroupHorizontal"),
      Svelte: SvelteHorizontal,
      Solid: s("RadioGroupHorizontal"),
    },
  },
  {
    id: "colors",
    title: "Custom Colors",
    component: RadioGroupColors,
    code: {
      React: r("RadioGroupColors"),
      Vue: v("RadioGroupColors"),
      Svelte: SvelteColors,
      Solid: s("RadioGroupColors"),
    },
  },
  {
    id: "sizes",
    title: "Sizes",
    component: RadioGroupSizes,
    code: {
      React: r("RadioGroupSizes"),
      Vue: v("RadioGroupSizes"),
      Svelte: SvelteSizes,
      Solid: s("RadioGroupSizes"),
    },
  },
  {
    id: "dashed",
    title: "Dashed Border",
    component: RadioGroupDashed,
    code: {
      React: r("RadioGroupDashed"),
      Vue: v("RadioGroupDashed"),
      Svelte: SvelteDashed,
      Solid: s("RadioGroupDashed"),
    },
  },
  {
    id: "solid",
    title: "Solid Fill",
    component: RadioGroupSolid,
    code: {
      React: r("RadioGroupSolid"),
      Vue: v("RadioGroupSolid"),
      Svelte: SvelteSolid,
      Solid: s("RadioGroupSolid"),
    },
  },
  {
    id: "description",
    title: "With Description",
    component: RadioGroupDescription,
    code: {
      React: r("RadioGroupDescription"),
      Vue: v("RadioGroupDescription"),
      Svelte: SvelteDescription,
      Solid: s("RadioGroupDescription"),
    },
  },
  {
    id: "chip",
    title: "Chip Style",
    component: RadioGroupChip,
    code: {
      React: r("RadioGroupChip"),
      Vue: v("RadioGroupChip"),
      Svelte: SvelteChip,
      Solid: s("RadioGroupChip"),
    },
  },
  {
    id: "list-group",
    title: "List Group",
    component: RadioGroupListGroup,
    code: {
      React: r("RadioGroupListGroup"),
      Vue: v("RadioGroupListGroup"),
      Svelte: SvelteListGroup,
      Solid: s("RadioGroupListGroup"),
    },
  },
  {
    id: "split-list-group",
    title: "Split List Group",
    component: RadioGroupSplitListGroup,
    code: {
      React: r("RadioGroupSplitListGroup"),
      Vue: v("RadioGroupSplitListGroup"),
      Svelte: SvelteSplitListGroup,
      Solid: s("RadioGroupSplitListGroup"),
    },
  },
  {
    id: "card-radio",
    title: "Card Radio",
    component: RadioGroupCardRadio,
    code: {
      React: r("RadioGroupCardRadio"),
      Vue: v("RadioGroupCardRadio"),
      Svelte: SvelteCardRadio,
      Solid: s("RadioGroupCardRadio"),
    },
  },
  {
    id: "card-radio-with-border",
    title: "Card Radio with Border",
    component: RadioGroupCardRadioWithBorder,
    code: {
      React: r("RadioGroupCardRadioWithBorder"),
      Vue: v("RadioGroupCardRadioWithBorder"),
      Svelte: SvelteCardRadioWithBorder,
      Solid: s("RadioGroupCardRadioWithBorder"),
    },
  },
  {
    id: "card-vertical",
    title: "Card Vertical",
    component: RadioGroupCardVertical,
    code: {
      React: r("RadioGroupCardVertical"),
      Vue: v("RadioGroupCardVertical"),
      Svelte: SvelteCardVertical,
      Solid: s("RadioGroupCardVertical"),
    },
  },
]
