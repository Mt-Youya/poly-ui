import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import { LabelBasic, LabelDisabled } from "./label"
const labelReactRaw = readDemoFile("label/label.tsx")
const labelVueRaw = readDemoFile("label/label.vue.tsx")
const labelSolidRaw = readDemoFile("label/label.solid.tsx")
import { LabelBasic as SvelteBasic, LabelDisabled as SvelteDisabled } from "./label.svelte"

const r = (fn: string) => extractExportFn(labelReactRaw, fn)
const v = (fn: string) => extractExportFn(labelVueRaw, fn)
const s = (fn: string) => extractExportFn(labelSolidRaw, fn)

export const labelDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: LabelBasic,
    code: { React: r("LabelBasic"), Vue: v("LabelBasic"), Svelte: SvelteBasic, Solid: s("LabelBasic") },
  },
  {
    id: "disabled",
    title: "Disabled",
    component: LabelDisabled,
    code: { React: r("LabelDisabled"), Vue: v("LabelDisabled"), Svelte: SvelteDisabled, Solid: s("LabelDisabled") },
  },
]
