import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import { KbdPreview, KbdTooltip } from "./kbd"
const kbdReactRaw = readDemoFile("kbd/kbd.tsx")
const kbdVueRaw = readDemoFile("kbd/kbd.vue.tsx")
const kbdSolidRaw = readDemoFile("kbd/kbd.solid.tsx")
import { KbdPreview as SveltePreview, KbdTooltip as SvelteTooltip } from "./kbd.svelte"

const r = (fn: string) => extractExportFn(kbdReactRaw, fn)
const v = (fn: string) => extractExportFn(kbdVueRaw, fn)
const s = (fn: string) => extractExportFn(kbdSolidRaw, fn)

export const kbdDemos: DemoConfig[] = [
  {
    id: "preview",
    title: "Preview",
    component: KbdPreview,
    code: { React: r("KbdPreview"), Vue: v("KbdPreview"), Svelte: SveltePreview, Solid: s("KbdPreview") },
  },
  {
    id: "tooltip",
    title: "Inside Tooltip",
    descriptionKey: "pages.kbd.tooltipDescription",
    component: KbdTooltip,
    code: { React: r("KbdTooltip"), Vue: v("KbdTooltip"), Svelte: SvelteTooltip, Solid: s("KbdTooltip") },
  },
]
