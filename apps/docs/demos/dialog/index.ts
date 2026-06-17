import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import { DialogBasicDemos, DialogRichContent, DialogPositioning, DialogAnimations } from "./dialog"
// NOTE: NO explicit .tsx/.ts extension on non-?raw imports
const dialogReactRaw = readDemoFile("dialog/dialog.tsx")
// NOTE: ?raw imports DO need the full extension
const dialogSolidRaw = readDemoFile("dialog/dialog.solid.tsx")
const dialogVueRaw = readDemoFile("dialog/dialog.vue.tsx")
import {
  DialogBasicDemos as SvelteBasicDemos,
  DialogPositioning as SveltePositioning,
  DialogRichContent as SvelteRichContent,
  DialogAnimations as SvelteAnimations,
} from "./dialog.svelte"

const r = function (region: string) {
  return extractExportFn(dialogReactRaw, region)
}
const s = function (region: string) {
  return extractExportFn(dialogSolidRaw, region)
}
const v = (fn: string) => extractExportFn(dialogVueRaw, fn)

export const dialogDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic Dialogs",
    component: DialogBasicDemos,
    code: {
      React: r("DialogBasic"),
      Vue: v("DialogBasicDemos"),
      Svelte: SvelteBasicDemos,
      Solid: s("DialogBasic"),
    },
  },
  {
    id: "rich-content",
    title: "Rich Content",
    component: DialogRichContent,
    code: {
      React: r("DialogRichContent"),
      Vue: v("DialogRichContent"),
      Svelte: SvelteRichContent,
      Solid: s("DialogRichContent"),
    },
  },
  {
    id: "positioning",
    title: "Positioning",
    component: DialogPositioning,
    code: {
      React: r("DialogPositioning"),
      Vue: v("DialogPositioning"),
      Svelte: SveltePositioning,
      Solid: s("DialogPositioning"),
    },
  },
  {
    id: "animations",
    title: "Animations",
    component: DialogAnimations,
    code: {
      React: r("DialogAnimations"),
      Vue: v("DialogAnimations"),
      Svelte: SvelteAnimations,
      Solid: s("DialogAnimations"),
    },
  },
]
