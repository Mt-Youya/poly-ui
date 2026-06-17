import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（用于 Preview 渲染） ─────────────────────────────────
import { SwitchBasic, SwitchWithLabel, SwitchDisabled, SwitchSizes, SwitchForm } from "./switch"

// ── ?raw 源码字符串（用于 React / Vue / Solid tab 按 fn 切片） ───────
const switchReactRaw = readDemoFile("switch/switch.tsx")
const switchVueRaw = readDemoFile("switch/switch.vue.tsx")
const switchSolidRaw = readDemoFile("switch/switch.solid.tsx")

// ── Svelte SFC 字符串（直接导入，无需 ?raw） ─────────────────────────
import {
  SwitchBasic as SvelteBasic,
  SwitchWithLabel as SvelteWithLabel,
  SwitchDisabled as SvelteDisabled,
  SwitchSizes as SvelteSizes,
  SwitchForm as SvelteForm,
} from "./switch.svelte"

// ── 预提取各框架各 fn ────────────────────────────────────────────────
const r = (fn: string) => extractExportFn(switchReactRaw, fn)
const v = (fn: string) => extractExportFn(switchVueRaw, fn)
const s = (fn: string) => extractExportFn(switchSolidRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const switchDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: SwitchBasic,
    code: { React: r("SwitchBasic"), Vue: v("SwitchBasic"), Svelte: SvelteBasic, Solid: s("SwitchBasic") },
  },
  {
    id: "with-label",
    title: "With Label",
    component: SwitchWithLabel,
    code: {
      React: r("SwitchWithLabel"),
      Vue: v("SwitchWithLabel"),
      Svelte: SvelteWithLabel,
      Solid: s("SwitchWithLabel"),
    },
  },
  {
    id: "disabled",
    title: "Disabled",
    component: SwitchDisabled,
    code: {
      React: r("SwitchDisabled"),
      Vue: v("SwitchDisabled"),
      Svelte: SvelteDisabled,
      Solid: s("SwitchDisabled"),
    },
  },
  {
    id: "sizes",
    title: "Sizes",
    component: SwitchSizes,
    code: { React: r("SwitchSizes"), Vue: v("SwitchSizes"), Svelte: SvelteSizes, Solid: s("SwitchSizes") },
  },
  {
    id: "form",
    title: "Settings Form",
    component: SwitchForm,
    code: { React: r("SwitchForm"), Vue: v("SwitchForm"), Svelte: SvelteForm, Solid: s("SwitchForm") },
  },
]
