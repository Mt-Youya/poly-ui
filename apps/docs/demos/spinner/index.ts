import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import { SpinnerSizes } from "./spinner"
const spinnerReactRaw = readDemoFile("spinner/spinner.tsx")
const spinnerVueRaw = readDemoFile("spinner/spinner.vue.tsx")
const spinnerSolidRaw = readDemoFile("spinner/spinner.solid.tsx")
import { SpinnerSizes as SvelteSizes } from "./spinner.svelte"

const r = (fn: string) => extractExportFn(spinnerReactRaw, fn)
const v = (fn: string) => extractExportFn(spinnerVueRaw, fn)
const s = (fn: string) => extractExportFn(spinnerSolidRaw, fn)

export const spinnerDemos: DemoConfig[] = [
  {
    id: "sizes",
    title: "Sizes",
    component: SpinnerSizes,
    code: { React: r("SpinnerSizes"), Vue: v("SpinnerSizes"), Svelte: SvelteSizes, Solid: s("SpinnerSizes") },
  },
]
