import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import { DrawerBasicDemo, DrawerDirections } from "./drawer"
const drawerReactRaw = readDemoFile("drawer/drawer.tsx")
const drawerVueRaw = readDemoFile("drawer/drawer.vue.tsx")
const drawerSolidRaw = readDemoFile("drawer/drawer.solid.tsx")
import { DrawerBasicDemo as SvelteBasicDemo, DrawerDirections as SvelteDirections } from "./drawer.svelte"

const r = (fn: string) => extractExportFn(drawerReactRaw, fn)
const v = (fn: string) => extractExportFn(drawerVueRaw, fn)
const s = (fn: string) => extractExportFn(drawerSolidRaw, fn)

export const drawerDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: DrawerBasicDemo,
    code: {
      React: r("DrawerBasicDemo"),
      Vue: v("DrawerBasicDemo"),
      Svelte: SvelteBasicDemo,
      Solid: s("DrawerBasicDemo"),
    },
  },
  {
    id: "directions",
    title: "Directions",
    component: DrawerDirections,
    code: {
      React: r("DrawerDirections"),
      Vue: v("DrawerDirections"),
      Svelte: SvelteDirections,
      Solid: s("DrawerDirections"),
    },
  },
]
