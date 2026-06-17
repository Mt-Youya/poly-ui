import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

import { ProgressBasic, ProgressDifferentValues, ProgressWithLabel } from "./progress"

const progressReactRaw = readDemoFile("progress/progress.tsx")
const progressVueRaw = readDemoFile("progress/progress.vue.tsx")
const progressSolidRaw = readDemoFile("progress/progress.solid.tsx")

import {
  ProgressBasic as SvelteBasic,
  ProgressDifferentValues as SvelteDifferentValues,
  ProgressWithLabel as SvelteWithLabel,
} from "./progress.svelte"

const r = (fn: string) => extractExportFn(progressReactRaw, fn)
const v = (fn: string) => extractExportFn(progressVueRaw, fn)
const s = (fn: string) => extractExportFn(progressSolidRaw, fn)

export const progressDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: ProgressBasic,
    code: { React: r("ProgressBasic"), Vue: v("ProgressBasic"), Svelte: SvelteBasic, Solid: s("ProgressBasic") },
  },
  {
    id: "different-values",
    title: "Different Values",
    component: ProgressDifferentValues,
    code: {
      React: r("ProgressDifferentValues"),
      Vue: v("ProgressDifferentValues"),
      Svelte: SvelteDifferentValues,
      Solid: s("ProgressDifferentValues"),
    },
  },
  {
    id: "with-label",
    title: "With Label",
    component: ProgressWithLabel,
    code: {
      React: r("ProgressWithLabel"),
      Vue: v("ProgressWithLabel"),
      Svelte: SvelteWithLabel,
      Solid: s("ProgressWithLabel"),
    },
  },
]
