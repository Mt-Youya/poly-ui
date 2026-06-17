import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import { AlertBasic, AlertOutlineColored, AlertSoft, AlertSolid, AlertSpecial } from "./alert"
// NOTE: NO explicit .tsx/.ts extension on non-?raw imports
const alertReactRaw = readDemoFile("alert/alert.tsx")
// NOTE: ?raw imports DO need the full extension
const alertSolidRaw = readDemoFile("alert/alert.solid.tsx")
const alertVueRaw = readDemoFile("alert/alert.vue.tsx")
import {
  AlertBasic as SvelteBasic,
  AlertOutlineColored as SvelteOutlineColored,
  AlertSoft as SvelteSoft,
  AlertSolid as SvelteSolid,
  AlertSpecial as SvelteSpecial,
} from "./alert.svelte"

const r = function (region: string) {
  return extractExportFn(alertReactRaw, region)
}
const s = function (region: string) {
  return extractExportFn(alertSolidRaw, region)
}
const v = (fn: string) => extractExportFn(alertVueRaw, fn)

export const alertDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: AlertBasic,
    code: {
      React: r("AlertBasic"),
      Vue: v("AlertBasic"),
      Svelte: SvelteBasic,
      Solid: s("AlertBasic"),
    },
  },
  {
    id: "outline-colored",
    title: "Outline Colored",
    descriptionKey: "pages.alert.variantsDescription",
    component: AlertOutlineColored,
    code: {
      React: r("AlertOutlineColored"),
      Vue: v("AlertOutlineColored"),
      Svelte: SvelteOutlineColored,
      Solid: s("AlertOutlineColored"),
    },
  },
  {
    id: "soft",
    title: "Soft",
    component: AlertSoft,
    code: {
      React: r("AlertSoft"),
      Vue: v("AlertSoft"),
      Svelte: SvelteSoft,
      Solid: s("AlertSoft"),
    },
  },
  {
    id: "solid",
    title: "Solid",
    component: AlertSolid,
    code: {
      React: r("AlertSolid"),
      Vue: v("AlertSolid"),
      Svelte: SvelteSolid,
      Solid: s("AlertSolidStyle"),
    },
  },
  {
    id: "special",
    title: "Special",
    component: AlertSpecial,
    code: {
      React: r("AlertSpecial"),
      Vue: v("AlertSpecial"),
      Svelte: SvelteSpecial,
      Solid: s("AlertSpecial"),
    },
  },
]
