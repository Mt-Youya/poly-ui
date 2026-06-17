import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（Preview 渲染用） ────────────────────────────────────
import {
  TextareaBasic,
  TextareaWithLabel,
  TextareaInvalid,
  TextareaPlaceholder,
  TextareaDisabled,
  TextareaReadOnly,
  TextareaWithButton,
  TextareaAutoGrow,
  TextareaFilled,
  TextareaSizes,
  TextareaStartIcon,
  TextareaEndIcon,
  TextareaOverlappingLabel,
  TextareaFloatingLabel,
  TextareaInsetLabel,
  TextareaNoResize,
  TextareaCharacterCount,
} from "./textarea"

// ── ?raw 源文件字符串（代码展示用） ─────────────────────────────────
const textareaReactRaw = readDemoFile("textarea/textarea.tsx")
const textareaVueRaw = readDemoFile("textarea/textarea.vue.tsx")
const textareaSolidRaw = readDemoFile("textarea/textarea.solid.tsx")

// ── Svelte：直接导入字符串（Svelte 不支持 TSX）─────────────────────
import {
  TextareaBasic as SvelteBasic,
  TextareaWithLabel as SvelteWithLabel,
  TextareaInvalid as SvelteInvalid,
  TextareaPlaceholder as SveltePlaceholder,
  TextareaDisabled as SvelteDisabled,
  TextareaReadOnly as SvelteReadOnly,
  TextareaWithButton as SvelteWithButton,
  TextareaAutoGrow as SvelteAutoGrow,
  TextareaFilled as SvelteFilled,
  TextareaSizes as SvelteSizes,
  TextareaNoResize as SvelteNoResize,
  TextareaStartIcon as SvelteStartIcon,
  TextareaEndIcon as SvelteEndIcon,
  TextareaOverlappingLabel as SvelteOverlappingLabel,
  TextareaFloatingLabel as SvelteFloatingLabel,
  TextareaInsetLabel as SvelteInsetLabel,
  TextareaCharacterCount as SvelteCharacterCount,
} from "./textarea.svelte"

// ── 按函数名提取各框架单函数代码 ────────────────────────────────────
const r = (fn: string) => extractExportFn(textareaReactRaw, fn)
const v = (fn: string) => extractExportFn(textareaVueRaw, fn)
const s = (fn: string) => extractExportFn(textareaSolidRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const textareaDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: TextareaBasic,
    code: { React: r("TextareaBasic"), Vue: v("TextareaBasic"), Svelte: SvelteBasic, Solid: s("TextareaBasic") },
  },
  {
    id: "with-label",
    title: "With Label",
    component: TextareaWithLabel,
    code: {
      React: r("TextareaWithLabel"),
      Vue: v("TextareaWithLabel"),
      Svelte: SvelteWithLabel,
      Solid: s("TextareaWithLabel"),
    },
  },
  {
    id: "invalid",
    title: "Invalid",
    component: TextareaInvalid,
    code: {
      React: r("TextareaInvalid"),
      Vue: v("TextareaInvalid"),
      Svelte: SvelteInvalid,
      Solid: s("TextareaInvalid"),
    },
  },
  {
    id: "placeholder",
    title: "Placeholder",
    component: TextareaPlaceholder,
    code: {
      React: r("TextareaPlaceholder"),
      Vue: v("TextareaPlaceholder"),
      Svelte: SveltePlaceholder,
      Solid: s("TextareaPlaceholder"),
    },
  },
  {
    id: "disabled",
    title: "Disabled",
    component: TextareaDisabled,
    code: {
      React: r("TextareaDisabled"),
      Vue: v("TextareaDisabled"),
      Svelte: SvelteDisabled,
      Solid: s("TextareaDisabled"),
    },
  },
  {
    id: "read-only",
    title: "Read Only",
    component: TextareaReadOnly,
    code: {
      React: r("TextareaReadOnly"),
      Vue: v("TextareaReadOnly"),
      Svelte: SvelteReadOnly,
      Solid: s("TextareaReadOnly"),
    },
  },
  {
    id: "with-button",
    title: "With Button",
    component: TextareaWithButton,
    code: {
      React: r("TextareaWithButton"),
      Vue: v("TextareaWithButton"),
      Svelte: SvelteWithButton,
      Solid: s("TextareaWithButton"),
    },
  },
  {
    id: "auto-grow",
    title: "Auto Grow",
    component: TextareaAutoGrow,
    code: {
      React: r("TextareaAutoGrow"),
      Vue: v("TextareaAutoGrow"),
      Svelte: SvelteAutoGrow,
      Solid: s("TextareaAutoGrow"),
    },
  },
  {
    id: "filled",
    title: "Filled",
    component: TextareaFilled,
    code: { React: r("TextareaFilled"), Vue: v("TextareaFilled"), Svelte: SvelteFilled, Solid: s("TextareaFilled") },
  },
  {
    id: "sizes",
    title: "Sizes",
    component: TextareaSizes,
    code: { React: r("TextareaSizes"), Vue: v("TextareaSizes"), Svelte: SvelteSizes, Solid: s("TextareaSizes") },
  },
  {
    id: "start-icon",
    title: "Start Icon",
    component: TextareaStartIcon,
    code: {
      React: r("TextareaStartIcon"),
      Vue: v("TextareaStartIcon"),
      Svelte: SvelteStartIcon,
      Solid: s("TextareaStartIcon"),
    },
  },
  {
    id: "end-icon",
    title: "End Icon",
    component: TextareaEndIcon,
    code: {
      React: r("TextareaEndIcon"),
      Vue: v("TextareaEndIcon"),
      Svelte: SvelteEndIcon,
      Solid: s("TextareaEndIcon"),
    },
  },
  {
    id: "overlapping-label",
    title: "Overlapping Label",
    component: TextareaOverlappingLabel,
    code: {
      React: r("TextareaOverlappingLabel"),
      Vue: v("TextareaOverlappingLabel"),
      Svelte: SvelteOverlappingLabel,
      Solid: s("TextareaOverlappingLabel"),
    },
  },
  {
    id: "floating-label",
    title: "Floating Label",
    component: TextareaFloatingLabel,
    code: {
      React: r("TextareaFloatingLabel"),
      Vue: v("TextareaFloatingLabel"),
      Svelte: SvelteFloatingLabel,
      Solid: s("TextareaFloatingLabel"),
    },
  },
  {
    id: "inset-label",
    title: "Inset Label",
    component: TextareaInsetLabel,
    code: {
      React: r("TextareaInsetLabel"),
      Vue: v("TextareaInsetLabel"),
      Svelte: SvelteInsetLabel,
      Solid: s("TextareaInsetLabel"),
    },
  },
  {
    id: "no-resize",
    title: "No Resize",
    component: TextareaNoResize,
    code: {
      React: r("TextareaNoResize"),
      Vue: v("TextareaNoResize"),
      Svelte: SvelteNoResize,
      Solid: s("TextareaNoResize"),
    },
  },
  {
    id: "character-count",
    title: "Character Count",
    component: TextareaCharacterCount,
    code: {
      React: r("TextareaCharacterCount"),
      Vue: v("TextareaCharacterCount"),
      Svelte: SvelteCharacterCount,
      Solid: s("TextareaCharacterCount"),
    },
  },
]
