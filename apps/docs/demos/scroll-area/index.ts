import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（Preview 渲染用） ────────────────────────────────────
import { ScrollAreaBasic, ScrollAreaHorizontal } from "./scroll-area"

// ── ?raw 源文件字符串（代码展示用） ─────────────────────────────────
const scrollAreaReactRaw = readDemoFile("scroll-area/scroll-area.tsx")
const scrollAreaVueRaw = readDemoFile("scroll-area/scroll-area.vue.tsx")
const scrollAreaSolidRaw = readDemoFile("scroll-area/scroll-area.solid.tsx")

// ── Svelte：直接导入字符串（Svelte 不支持 TSX）─────────────────────
import { ScrollAreaBasic as SvelteBasic, ScrollAreaHorizontal as SvelteHorizontal } from "./scroll-area.svelte"

// ── 按函数名提取各框架单函数代码 ────────────────────────────────────
const r = (fn: string) => extractExportFn(scrollAreaReactRaw, fn)
const v = (fn: string) => extractExportFn(scrollAreaVueRaw, fn)
const s = (fn: string) => extractExportFn(scrollAreaSolidRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const scrollAreaDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: ScrollAreaBasic,
    code: { React: r("ScrollAreaBasic"), Vue: v("ScrollAreaBasic"), Svelte: SvelteBasic, Solid: s("ScrollAreaBasic") },
  },
  {
    id: "horizontal",
    title: "Horizontal",
    component: ScrollAreaHorizontal,
    code: {
      React: r("ScrollAreaHorizontal"),
      Vue: v("ScrollAreaHorizontal"),
      Svelte: SvelteHorizontal,
      Solid: s("ScrollAreaHorizontal"),
    },
  },
]
