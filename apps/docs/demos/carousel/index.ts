import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（用于 Preview 渲染） ─────────────────────────────────
import { CarouselBasic, CarouselMultiple } from "./carousel"

// ── ?raw 源码字符串（用于 React / Solid tab 按 region 切片） ────────
const carouselReactRaw = readDemoFile("carousel/carousel.tsx")
const carouselSolidRaw = readDemoFile("carousel/carousel.solid.tsx")

// ── Vue / Svelte SFC 字符串（直接导入，无需 ?raw） ──────────────────
const carouselVueRaw = readDemoFile("carousel/carousel.vue.tsx")
import { CarouselBasic as SvelteBasic, CarouselMultiple as SvelteMultiple } from "./carousel.svelte"

// ── 预提取 React / Solid / Vue 各 region ────────────────────────────
const r = (fn: string) => extractExportFn(carouselReactRaw, fn)
const s = (fn: string) => extractExportFn(carouselSolidRaw, fn)
const v = (fn: string) => extractExportFn(carouselVueRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const carouselDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: CarouselBasic,
    code: { React: r("CarouselBasic"), Vue: v("CarouselBasic"), Svelte: SvelteBasic, Solid: s("CarouselBasic") },
  },
  {
    id: "multiple",
    title: "Multiple Per View",
    descriptionKey: "pages.carousel.multipleItemsDesc",
    component: CarouselMultiple,
    code: {
      React: r("CarouselMultiple"),
      Vue: v("CarouselMultiple"),
      Svelte: SvelteMultiple,
      Solid: s("CarouselMultiple"),
    },
  },
]
