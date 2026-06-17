import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（用于 Preview 渲染） ─────────────────────────────────
import {
  CheckboxBasic,
  CheckboxIndeterminate,
  CheckboxDashed,
  CheckboxTodo,
  CheckboxSizes,
  CheckboxBadge,
  CheckboxDescription,
  CheckboxHorizontalGroup,
  CheckboxVerticalGroup,
  CheckboxColors,
  CheckboxCustomIcons,
  CheckboxFilledIcons,
  CheckboxCard,
  CheckboxListGroup,
  CheckboxTree,
  CheckboxForm,
  CheckboxAnimated,
  CheckboxAnimatedTodo,
  CheckboxConfetti,
} from "./checkbox"

// ── ?raw 源码字符串（用于 React / Solid tab 按 region 切片） ────────
const checkboxReactRaw = readDemoFile("checkbox/checkbox.tsx")
const checkboxSolidRaw = readDemoFile("checkbox/checkbox.solid.tsx")

// ── Vue / Svelte SFC 字符串（直接导入，无需 ?raw） ──────────────────
const checkboxVueRaw = readDemoFile("checkbox/checkbox.vue.tsx")
import {
  CheckboxBasic as SvelteBasic,
  CheckboxIndeterminate as SvelteIndeterminate,
  CheckboxDashed as SvelteDashed,
  CheckboxTodo as SvelteTodo,
  CheckboxSizes as SvelteSizes,
  CheckboxBadge as SvelteBadge,
  CheckboxDescription as SvelteDescription,
  CheckboxHorizontalGroup as SvelteHorizontalGroup,
  CheckboxVerticalGroup as SvelteVerticalGroup,
  CheckboxColors as SvelteColors,
  CheckboxCustomIcons as SvelteCustomIcons,
  CheckboxFilledIcons as SvelteFilledIcons,
  CheckboxCard as SvelteCard,
  CheckboxListGroup as SvelteListGroup,
  CheckboxTree as SvelteTree,
  CheckboxForm as SvelteForm,
  CheckboxAnimated as SvelteAnimated,
  CheckboxAnimatedTodo as SvelteAnimatedTodo,
  CheckboxConfetti as SvelteConfetti,
} from "./checkbox.svelte"

// ── 预提取 React / Solid 各 region ──────────────────────────────────
const r = (fn: string) => extractExportFn(checkboxReactRaw, fn)
const s = (fn: string) => extractExportFn(checkboxSolidRaw, fn)
const v = (fn: string) => extractExportFn(checkboxVueRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const checkboxDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: CheckboxBasic,
    code: { React: r("CheckboxBasic"), Vue: v("CheckboxBasic"), Svelte: SvelteBasic, Solid: s("CheckboxBasic") },
  },
  {
    id: "indeterminate",
    title: "Indeterminate",
    component: CheckboxIndeterminate,
    code: {
      React: r("CheckboxIndeterminate"),
      Vue: v("CheckboxIndeterminate"),
      Svelte: SvelteIndeterminate,
      Solid: s("CheckboxIndeterminate"),
    },
  },
  {
    id: "dashed",
    title: "Dashed Border",
    component: CheckboxDashed,
    code: { React: r("CheckboxDashed"), Vue: v("CheckboxDashed"), Svelte: SvelteDashed, Solid: s("CheckboxDashed") },
  },
  {
    id: "todo",
    title: "Todo Strikethrough",
    component: CheckboxTodo,
    code: { React: r("CheckboxTodo"), Vue: v("CheckboxTodo"), Svelte: SvelteTodo, Solid: s("CheckboxTodo") },
  },
  {
    id: "sizes",
    title: "Sizes",
    component: CheckboxSizes,
    code: { React: r("CheckboxSizes"), Vue: v("CheckboxSizes"), Svelte: SvelteSizes, Solid: s("CheckboxSizes") },
  },
  {
    id: "badge",
    title: "Badge Style",
    component: CheckboxBadge,
    code: { React: r("CheckboxBadge"), Vue: v("CheckboxBadge"), Svelte: SvelteBadge, Solid: s("CheckboxBadge") },
  },
  {
    id: "description",
    title: "With Description",
    component: CheckboxDescription,
    code: {
      React: r("CheckboxDescription"),
      Vue: v("CheckboxDescription"),
      Svelte: SvelteDescription,
      Solid: s("CheckboxDescription"),
    },
  },
  {
    id: "horizontal-group",
    title: "Horizontal Group",
    component: CheckboxHorizontalGroup,
    code: {
      React: r("CheckboxHorizontalGroup"),
      Vue: v("CheckboxHorizontalGroup"),
      Svelte: SvelteHorizontalGroup,
      Solid: s("CheckboxHorizontalGroup"),
    },
  },
  {
    id: "vertical-group",
    title: "Vertical Group",
    component: CheckboxVerticalGroup,
    code: {
      React: r("CheckboxVerticalGroup"),
      Vue: v("CheckboxVerticalGroup"),
      Svelte: SvelteVerticalGroup,
      Solid: s("CheckboxVerticalGroup"),
    },
  },
  {
    id: "colors",
    title: "Custom Colors",
    component: CheckboxColors,
    code: { React: r("CheckboxColors"), Vue: v("CheckboxColors"), Svelte: SvelteColors, Solid: s("CheckboxColors") },
  },
  {
    id: "custom-icons",
    title: "Custom Icons",
    component: CheckboxCustomIcons,
    code: {
      React: r("CheckboxCustomIcons"),
      Vue: v("CheckboxCustomIcons"),
      Svelte: SvelteCustomIcons,
      Solid: s("CheckboxCustomIcons"),
    },
  },
  {
    id: "filled-icons",
    title: "Filled Icon Style",
    component: CheckboxFilledIcons,
    code: {
      React: r("CheckboxFilledIcons"),
      Vue: v("CheckboxFilledIcons"),
      Svelte: SvelteFilledIcons,
      Solid: s("CheckboxFilledIcons"),
    },
  },
  {
    id: "card",
    title: "Card Style",
    component: CheckboxCard,
    code: { React: r("CheckboxCard"), Vue: v("CheckboxCard"), Svelte: SvelteCard, Solid: s("CheckboxCard") },
  },
  {
    id: "list-group",
    title: "List Group",
    component: CheckboxListGroup,
    code: {
      React: r("CheckboxListGroup"),
      Vue: v("CheckboxListGroup"),
      Svelte: SvelteListGroup,
      Solid: s("CheckboxListGroup"),
    },
  },
  {
    id: "tree",
    title: "Parent-Child Tree",
    component: CheckboxTree,
    code: { React: r("CheckboxTree"), Vue: v("CheckboxTree"), Svelte: SvelteTree, Solid: s("CheckboxTree") },
  },
  {
    id: "form",
    title: "Form with Buttons",
    component: CheckboxForm,
    code: { React: r("CheckboxForm"), Vue: v("CheckboxForm"), Svelte: SvelteForm, Solid: s("CheckboxForm") },
  },
  {
    id: "animated",
    title: "Animated",
    component: CheckboxAnimated,
    code: {
      React: r("CheckboxAnimated"),
      Vue: v("CheckboxAnimated"),
      Svelte: SvelteAnimated,
      Solid: s("CheckboxAnimated"),
    },
  },
  {
    id: "animated-todo",
    title: "Animated Todo",
    component: CheckboxAnimatedTodo,
    code: {
      React: r("CheckboxAnimatedTodo"),
      Vue: v("CheckboxAnimatedTodo"),
      Svelte: SvelteAnimatedTodo,
      Solid: s("CheckboxAnimatedTodo"),
    },
  },
  {
    id: "confetti",
    title: "Confetti",
    component: CheckboxConfetti,
    code: {
      React: r("CheckboxConfetti"),
      Vue: v("CheckboxConfetti"),
      Svelte: SvelteConfetti,
      Solid: s("CheckboxConfetti"),
    },
  },
]
