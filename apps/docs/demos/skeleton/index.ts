import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import { SkeletonBasic, SkeletonCard, SkeletonProfile } from "./skeleton"
const skeletonReactRaw = readDemoFile("skeleton/skeleton.tsx")
const skeletonSolidRaw = readDemoFile("skeleton/skeleton.solid.tsx")
const skeletonVueRaw = readDemoFile("skeleton/skeleton.vue.tsx")
import {
  SkeletonBasic as SvelteBasic,
  SkeletonCard as SvelteCard,
  SkeletonProfile as SvelteProfile,
} from "./skeleton.svelte"

const r = (fn: string) => extractExportFn(skeletonReactRaw, fn)
const v = (fn: string) => extractExportFn(skeletonVueRaw, fn)
const s = (fn: string) => extractExportFn(skeletonSolidRaw, fn)

export const skeletonDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic Usage",
    descriptionKey: "pages.skeleton.usageDescription",
    component: SkeletonBasic,
    code: { React: r("SkeletonBasic"), Vue: v("SkeletonBasic"), Svelte: SvelteBasic, Solid: s("SkeletonBasic") },
  },
  {
    id: "card",
    title: "Card Skeleton",
    descriptionKey: "pages.skeleton.cardSkeletonDescription",
    component: SkeletonCard,
    code: { React: r("SkeletonCard"), Vue: v("SkeletonCard"), Svelte: SvelteCard, Solid: s("SkeletonCard") },
  },
  {
    id: "profile",
    title: "Profile Skeleton",
    component: SkeletonProfile,
    code: {
      React: r("SkeletonProfile"),
      Vue: v("SkeletonProfile"),
      Svelte: SvelteProfile,
      Solid: s("SkeletonProfile"),
    },
  },
]
