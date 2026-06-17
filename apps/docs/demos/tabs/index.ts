import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

import {
  TabsDefault,
  TabsWithIcons,
  TabsWithBadge,
  TabsSolidPills,
  TabsOutlinedPills,
  TabsUnderline,
  TabsSharp,
  TabsLifted,
  TabsCustom,
  TabsCustomUnderline,
  TabsVertical,
  TabsVerticalUnderline,
  TabsVerticalSoft,
  TabsVerticalSolid,
  TabsVerticalWithIcons,
  TabsVerticalWithBadge,
} from "./tabs"

const tabsReactRaw = readDemoFile("tabs/tabs.tsx")
const tabsVueRaw = readDemoFile("tabs/tabs.vue.tsx")
const tabsSolidRaw = readDemoFile("tabs/tabs.solid.tsx")

import {
  TabsDefault as SvelteDefault,
  TabsWithIcons as SvelteWithIcons,
  TabsWithBadge as SvelteWithBadge,
  TabsSolidPills as SvelteSolidPills,
  TabsOutlinedPills as SvelteOutlinedPills,
  TabsUnderline as SvelteUnderline,
  TabsSharp as SvelteSharp,
  TabsLifted as SvelteLifted,
  TabsCustom as SvelteCustom,
  TabsCustomUnderline as SvelteCustomUnderline,
  TabsVertical as SvelteVertical,
  TabsVerticalUnderline as SvelteVerticalUnderline,
  TabsVerticalSoft as SvelteVerticalSoft,
  TabsVerticalSolid as SvelteVerticalSolid,
  TabsVerticalWithIcons as SvelteVerticalWithIcons,
  TabsVerticalWithBadge as SvelteVerticalWithBadge,
} from "./tabs.svelte"

const r = (fn: string) => extractExportFn(tabsReactRaw, fn)
const v = (fn: string) => extractExportFn(tabsVueRaw, fn)
const s = (fn: string) => extractExportFn(tabsSolidRaw, fn)

export const tabsDemos: DemoConfig[] = [
  {
    id: "default",
    title: "Default",
    component: TabsDefault,
    code: { React: r("TabsDefault"), Vue: v("TabsDefault"), Svelte: SvelteDefault, Solid: s("TabsDefault") },
  },
  {
    id: "with-icons",
    title: "With Icons",
    component: TabsWithIcons,
    code: { React: r("TabsWithIcons"), Vue: v("TabsWithIcons"), Svelte: SvelteWithIcons, Solid: s("TabsWithIcons") },
  },
  {
    id: "with-badge",
    title: "With Badge",
    component: TabsWithBadge,
    code: { React: r("TabsWithBadge"), Vue: v("TabsWithBadge"), Svelte: SvelteWithBadge, Solid: s("TabsWithBadge") },
  },
  {
    id: "solid-pills",
    title: "Solid Pills",
    component: TabsSolidPills,
    code: {
      React: r("TabsSolidPills"),
      Vue: v("TabsSolidPills"),
      Svelte: SvelteSolidPills,
      Solid: s("TabsSolidPills"),
    },
  },
  {
    id: "outlined-pills",
    title: "Outlined Pills",
    component: TabsOutlinedPills,
    code: {
      React: r("TabsOutlinedPills"),
      Vue: v("TabsOutlinedPills"),
      Svelte: SvelteOutlinedPills,
      Solid: s("TabsOutlinedPills"),
    },
  },
  {
    id: "underline",
    title: "Underline",
    component: TabsUnderline,
    code: { React: r("TabsUnderline"), Vue: v("TabsUnderline"), Svelte: SvelteUnderline, Solid: s("TabsUnderline") },
  },
  {
    id: "sharp",
    title: "Sharp",
    component: TabsSharp,
    code: { React: r("TabsSharp"), Vue: v("TabsSharp"), Svelte: SvelteSharp, Solid: s("TabsSharp") },
  },
  {
    id: "lifted",
    title: "Lifted",
    component: TabsLifted,
    code: { React: r("TabsLifted"), Vue: v("TabsLifted"), Svelte: SvelteLifted, Solid: s("TabsLifted") },
  },
  {
    id: "custom",
    title: "Custom",
    component: TabsCustom,
    code: { React: r("TabsCustom"), Vue: v("TabsCustom"), Svelte: SvelteCustom, Solid: s("TabsCustom") },
  },
  {
    id: "custom-underline",
    title: "Custom Underline",
    component: TabsCustomUnderline,
    code: {
      React: r("TabsCustomUnderline"),
      Vue: v("TabsCustomUnderline"),
      Svelte: SvelteCustomUnderline,
      Solid: s("TabsCustomUnderline"),
    },
  },
  {
    id: "vertical",
    title: "Vertical",
    component: TabsVertical,
    code: { React: r("TabsVertical"), Vue: v("TabsVertical"), Svelte: SvelteVertical, Solid: s("TabsVertical") },
  },
  {
    id: "vertical-underline",
    title: "Vertical Underline",
    component: TabsVerticalUnderline,
    code: {
      React: r("TabsVerticalUnderline"),
      Vue: v("TabsVerticalUnderline"),
      Svelte: SvelteVerticalUnderline,
      Solid: s("TabsVerticalUnderline"),
    },
  },
  {
    id: "vertical-soft",
    title: "Vertical Soft",
    component: TabsVerticalSoft,
    code: {
      React: r("TabsVerticalSoft"),
      Vue: v("TabsVerticalSoft"),
      Svelte: SvelteVerticalSoft,
      Solid: s("TabsVerticalSoft"),
    },
  },
  {
    id: "vertical-solid",
    title: "Vertical Solid",
    component: TabsVerticalSolid,
    code: {
      React: r("TabsVerticalSolid"),
      Vue: v("TabsVerticalSolid"),
      Svelte: SvelteVerticalSolid,
      Solid: s("TabsVerticalSolid"),
    },
  },
  {
    id: "vertical-with-icons",
    title: "Vertical with Icons",
    component: TabsVerticalWithIcons,
    code: {
      React: r("TabsVerticalWithIcons"),
      Vue: v("TabsVerticalWithIcons"),
      Svelte: SvelteVerticalWithIcons,
      Solid: s("TabsVerticalWithIcons"),
    },
  },
  {
    id: "vertical-with-badge",
    title: "Vertical with Badge",
    component: TabsVerticalWithBadge,
    code: {
      React: r("TabsVerticalWithBadge"),
      Vue: v("TabsVerticalWithBadge"),
      Svelte: SvelteVerticalWithBadge,
      Solid: s("TabsVerticalWithBadge"),
    },
  },
]
