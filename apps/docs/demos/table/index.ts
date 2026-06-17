import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（Preview 渲染用） ────────────────────────────────────
import {
  TableDefault,
  TableBordered,
  TableRounded,
  TableVerticalLines,
  TableNoBorder,
  TableStripedRows,
  TableStripedColumns,
  TableHighlightedRow,
  TableWithAvatar,
  TableSelectableRows,
  TableStickyColumn,
  TableVertical,
  TableProductWithActions,
} from "./table"

// ── ?raw 源文件字符串（代码展示用） ─────────────────────────────────
const tableReactRaw = readDemoFile("table/table.tsx")
const tableVueRaw = readDemoFile("table/table.vue.tsx")
const tableSolidRaw = readDemoFile("table/table.solid.tsx")

// ── Svelte：直接导入字符串（Svelte 不支持 TSX）─────────────────────
import {
  TableDefault as SvelteDefault,
  TableBordered as SvelteBordered,
  TableRounded as SvelteRounded,
  TableVerticalLines as SvelteVerticalLines,
  TableNoBorder as SvelteNoBorder,
  TableStripedRows as SvelteStripedRows,
  TableStripedColumns as SvelteStripedColumns,
  TableHighlightedRow as SvelteHighlightedRow,
  TableWithAvatar as SvelteWithAvatar,
  TableSelectableRows as SvelteSelectableRows,
  TableStickyColumn as SvelteStickyColumn,
  TableVertical as SvelteVertical,
  TableProductWithActions as SvelteProductWithActions,
} from "./table.svelte"

// ── 按函数名提取各框架单函数代码 ────────────────────────────────────
const r = (fn: string) => extractExportFn(tableReactRaw, fn)
const v = (fn: string) => extractExportFn(tableVueRaw, fn)
const s = (fn: string) => extractExportFn(tableSolidRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const tableDemos: DemoConfig[] = [
  {
    id: "default",
    title: "Default",
    component: TableDefault,
    code: { React: r("TableDefault"), Vue: v("TableDefault"), Svelte: SvelteDefault, Solid: s("TableDefault") },
  },
  {
    id: "bordered",
    title: "Bordered",
    component: TableBordered,
    code: { React: r("TableBordered"), Vue: v("TableBordered"), Svelte: SvelteBordered, Solid: s("TableBordered") },
  },
  {
    id: "rounded",
    title: "Rounded",
    component: TableRounded,
    code: { React: r("TableRounded"), Vue: v("TableRounded"), Svelte: SvelteRounded, Solid: s("TableRounded") },
  },
  {
    id: "vertical-lines",
    title: "Vertical Lines",
    component: TableVerticalLines,
    code: {
      React: r("TableVerticalLines"),
      Vue: v("TableVerticalLines"),
      Svelte: SvelteVerticalLines,
      Solid: s("TableVerticalLines"),
    },
  },
  {
    id: "no-border",
    title: "No Border",
    component: TableNoBorder,
    code: { React: r("TableNoBorder"), Vue: v("TableNoBorder"), Svelte: SvelteNoBorder, Solid: s("TableNoBorder") },
  },
  {
    id: "striped-rows",
    title: "Striped Rows",
    component: TableStripedRows,
    code: {
      React: r("TableStripedRows"),
      Vue: v("TableStripedRows"),
      Svelte: SvelteStripedRows,
      Solid: s("TableStripedRows"),
    },
  },
  {
    id: "striped-columns",
    title: "Striped Columns",
    component: TableStripedColumns,
    code: {
      React: r("TableStripedColumns"),
      Vue: v("TableStripedColumns"),
      Svelte: SvelteStripedColumns,
      Solid: s("TableStripedColumns"),
    },
  },
  {
    id: "highlighted-row",
    title: "Highlighted Row",
    component: TableHighlightedRow,
    code: {
      React: r("TableHighlightedRow"),
      Vue: v("TableHighlightedRow"),
      Svelte: SvelteHighlightedRow,
      Solid: s("TableHighlightedRow"),
    },
  },
  {
    id: "with-avatar",
    title: "With Avatar",
    component: TableWithAvatar,
    code: {
      React: r("TableWithAvatar"),
      Vue: v("TableWithAvatar"),
      Svelte: SvelteWithAvatar,
      Solid: s("TableWithAvatar"),
    },
  },
  {
    id: "selectable-rows",
    title: "Selectable Rows",
    component: TableSelectableRows,
    code: {
      React: r("TableSelectableRows"),
      Vue: v("TableSelectableRows"),
      Svelte: SvelteSelectableRows,
      Solid: s("TableSelectableRows"),
    },
  },
  {
    id: "sticky-column",
    title: "Sticky Column",
    component: TableStickyColumn,
    code: {
      React: r("TableStickyColumn"),
      Vue: v("TableStickyColumn"),
      Svelte: SvelteStickyColumn,
      Solid: s("TableStickyColumn"),
    },
  },
  {
    id: "vertical",
    title: "Vertical",
    component: TableVertical,
    code: { React: r("TableVertical"), Vue: v("TableVertical"), Svelte: SvelteVertical, Solid: s("TableVertical") },
  },
  {
    id: "product-with-actions",
    title: "Product with Actions",
    component: TableProductWithActions,
    code: {
      React: r("TableProductWithActions"),
      Vue: v("TableProductWithActions"),
      Svelte: SvelteProductWithActions,
      Solid: s("TableProductWithActions"),
    },
  },
]
