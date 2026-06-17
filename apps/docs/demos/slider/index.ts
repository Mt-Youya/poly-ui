import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import { SliderDefault, SliderRange, SliderDisabled } from "./slider"
const sliderReactRaw = readDemoFile("slider/slider.tsx")
const sliderSolidRaw = readDemoFile("slider/slider.solid.tsx")
const sliderVueRaw = readDemoFile("slider/slider.vue.tsx")
import {
  SliderDefault as SvelteDefault,
  SliderRange as SvelteRange,
  SliderDisabled as SvelteDisabled,
} from "./slider.svelte"

const r = function (region: string) {
  return extractExportFn(sliderReactRaw, region)
}
const s = function (region: string) {
  return extractExportFn(sliderSolidRaw, region)
}
const v = (fn: string) => extractExportFn(sliderVueRaw, fn)

export const sliderDemos: DemoConfig[] = [
  {
    id: "default",
    title: "Default",
    descriptionKey: "pages.slider.defaultDescription",
    component: SliderDefault,
    code: { React: r("SliderDefault"), Vue: v("SliderDefault"), Svelte: SvelteDefault, Solid: s("SliderDefault") },
  },
  {
    id: "range",
    title: "Range",
    descriptionKey: "pages.slider.rangeDescription",
    component: SliderRange,
    code: { React: r("SliderRange"), Vue: v("SliderRange"), Svelte: SvelteRange, Solid: s("SliderRange") },
  },
  {
    id: "disabled",
    title: "Disabled",
    descriptionKey: "pages.slider.disabledDescription",
    component: SliderDisabled,
    code: { React: r("SliderDisabled"), Vue: v("SliderDisabled"), Svelte: SvelteDisabled, Solid: s("SliderDisabled") },
  },
]
