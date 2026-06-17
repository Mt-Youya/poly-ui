import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import { HoverCardPreview } from "./hover-card"
const hoverCardReactRaw = readDemoFile("hover-card/hover-card.tsx")
const hoverCardSolidRaw = readDemoFile("hover-card/hover-card.solid.tsx")
const hoverCardVueRaw = readDemoFile("hover-card/hover-card.vue.tsx")
import { HoverCardPreview as SveltePreview } from "./hover-card.svelte"

const r = function (region: string) {
  return extractExportFn(hoverCardReactRaw, region)
}
const s = function (region: string) {
  return extractExportFn(hoverCardSolidRaw, region)
}
const v = (fn: string) => extractExportFn(hoverCardVueRaw, fn)

export const hoverCardDemos: DemoConfig[] = [
  {
    id: "preview",
    title: "Preview",
    component: HoverCardPreview,
    code: {
      React: r("HoverCardPreview"),
      Vue: v("HoverCardPreview"),
      Svelte: SveltePreview,
      Solid: s("HoverCardPreview"),
    },
  },
]
