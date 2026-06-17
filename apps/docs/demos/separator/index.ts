import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import { SeparatorOrientation, SeparatorRealWorld } from "./separator"
const separatorReactRaw = readDemoFile("separator/separator.tsx")
const separatorSolidRaw = readDemoFile("separator/separator.solid.tsx")
const separatorVueRaw = readDemoFile("separator/separator.vue.tsx")
import { SeparatorOrientation as SvelteOrientation, SeparatorRealWorld as SvelteRealWorld } from "./separator.svelte"

const r = (fn: string) => extractExportFn(separatorReactRaw, fn)
const s = (fn: string) => extractExportFn(separatorSolidRaw, fn)
const v = (fn: string) => extractExportFn(separatorVueRaw, fn)

export const separatorDemos: DemoConfig[] = [
  {
    id: "orientation",
    title: "Orientation",
    component: SeparatorOrientation,
    code: {
      React: r("SeparatorOrientation"),
      Vue: v("SeparatorOrientation"),
      Svelte: SvelteOrientation,
      Solid: s("SeparatorOrientation"),
    },
  },
  {
    id: "real-world",
    title: "Real-world Example",
    component: SeparatorRealWorld,
    code: {
      React: r("SeparatorRealWorld"),
      Vue: v("SeparatorRealWorld"),
      Svelte: SvelteRealWorld,
      Solid: s("SeparatorRealWorld"),
    },
  },
]
