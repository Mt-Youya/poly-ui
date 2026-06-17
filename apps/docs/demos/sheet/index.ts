import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import { SheetSide, SheetWithForm, SheetNoCloseButton, SheetNavigationMenu } from "./sheet"
const sheetReactRaw = readDemoFile("sheet/sheet.tsx")
const sheetVueRaw = readDemoFile("sheet/sheet.vue.tsx")
const sheetSolidRaw = readDemoFile("sheet/sheet.solid.tsx")
import {
  SheetSide as SvelteSide,
  SheetWithForm as SvelteWithForm,
  SheetNoCloseButton as SvelteNoCloseButton,
  SheetNavigationMenu as SvelteNavigationMenu,
} from "./sheet.svelte"

const r = (fn: string) => extractExportFn(sheetReactRaw, fn)
const v = (fn: string) => extractExportFn(sheetVueRaw, fn)
const s = (fn: string) => extractExportFn(sheetSolidRaw, fn)

export const sheetDemos: DemoConfig[] = [
  {
    id: "side",
    title: "Side",
    component: SheetSide,
    code: {
      React: r("SheetSide"),
      Vue: v("SheetSide"),
      Svelte: SvelteSide,
      Solid: s("SheetSide"),
    },
  },
  {
    id: "with-form",
    title: "With Form",
    component: SheetWithForm,
    code: {
      React: r("SheetWithForm"),
      Vue: v("SheetWithForm"),
      Svelte: SvelteWithForm,
      Solid: s("SheetWithForm"),
    },
  },
  {
    id: "no-close-button",
    title: "No Close Button",
    component: SheetNoCloseButton,
    code: {
      React: r("SheetNoCloseButton"),
      Vue: v("SheetNoCloseButton"),
      Svelte: SvelteNoCloseButton,
      Solid: s("SheetNoCloseButton"),
    },
  },
  {
    id: "navigation-menu",
    title: "Navigation Menu",
    component: SheetNavigationMenu,
    code: {
      React: r("SheetNavigationMenu"),
      Vue: v("SheetNavigationMenu"),
      Svelte: SvelteNavigationMenu,
      Solid: s("SheetNavigationMenu"),
    },
  },
]
