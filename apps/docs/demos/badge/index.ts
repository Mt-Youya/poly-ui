import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import {
  BadgeVariants,
  BadgeSizes,
  BadgeShape,
  BadgeWithIcons,
  BadgeCustomColors,
  BadgeGradient,
  BadgeWithAvatar,
} from "./badge"
const badgeReactRaw = readDemoFile("badge/badge.tsx")
const badgeSolidRaw = readDemoFile("badge/badge.solid.tsx")
const badgeVueRaw = readDemoFile("badge/badge.vue.tsx")
import {
  BadgeVariants as SvelteVariants,
  BadgeSizes as SvelteSizes,
  BadgeShape as SvelteShape,
  BadgeCustomColors as SvelteCustomColors,
  BadgeGradient as SvelteGradient,
  BadgeWithIcons as SvelteWithIcons,
  BadgeWithAvatar as SvelteWithAvatar,
} from "./badge.svelte"

const r = function (region: string) {
  return extractExportFn(badgeReactRaw, region)
}
const s = function (region: string) {
  return extractExportFn(badgeSolidRaw, region)
}
const v = (fn: string) => extractExportFn(badgeVueRaw, fn)

export const badgeDemos: DemoConfig[] = [
  {
    id: "variants",
    title: "Variants",
    descriptionKey: "pages.badge.variantsDescription",
    component: BadgeVariants,
    code: { React: r("BadgeVariants"), Vue: v("BadgeVariants"), Svelte: SvelteVariants, Solid: s("BadgeVariants") },
  },
  {
    id: "sizes",
    title: "Sizes",
    component: BadgeSizes,
    code: { React: r("BadgeSizes"), Vue: v("BadgeSizes"), Svelte: SvelteSizes, Solid: s("BadgeSizes") },
  },
  {
    id: "shape",
    title: "Shape",
    component: BadgeShape,
    code: { React: r("BadgeShape"), Vue: v("BadgeShape"), Svelte: SvelteShape, Solid: s("BadgeShape") },
  },
  {
    id: "with-icons",
    title: "With Icons",
    component: BadgeWithIcons,
    code: { React: r("BadgeWithIcons"), Vue: v("BadgeWithIcons"), Svelte: SvelteWithIcons, Solid: s("BadgeWithIcons") },
  },
  {
    id: "custom-colors",
    title: "Custom Colors",
    component: BadgeCustomColors,
    code: {
      React: r("BadgeCustomColors"),
      Vue: v("BadgeCustomColors"),
      Svelte: SvelteCustomColors,
      Solid: s("BadgeCustomColors"),
    },
  },
  {
    id: "gradient",
    title: "Gradient",
    component: BadgeGradient,
    code: { React: r("BadgeGradient"), Vue: v("BadgeGradient"), Svelte: SvelteGradient, Solid: s("BadgeGradient") },
  },
  {
    id: "with-avatar",
    title: "With Avatar / Media",
    component: BadgeWithAvatar,
    code: {
      React: r("BadgeWithAvatar"),
      Vue: v("BadgeWithAvatar"),
      Svelte: SvelteWithAvatar,
      Solid: s("BadgeWithAvatar"),
    },
  },
]
