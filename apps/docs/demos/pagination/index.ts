import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（Preview 渲染用） ────────────────────────────────────
import {
  PaginationBasic,
  PaginationWithEllipsis,
  PaginationIconArrows,
  PaginationPrimaryActive,
  PaginationSecondaryActive,
  PaginationBordered,
  PaginationRounded,
  PaginationEllipsisTooltip,
  PaginationUnderlineActive,
  PaginationCard,
  PaginationNumberless,
  PaginationNumberlessText,
  PaginationMini,
  PaginationPageSelect,
  PaginationTable,
} from "./pagination"

// ── ?raw 源文件字符串（代码展示用） ─────────────────────────────────
const paginationReactRaw = readDemoFile("pagination/pagination.tsx")
const paginationVueRaw = readDemoFile("pagination/pagination.vue.tsx")
const paginationSolidRaw = readDemoFile("pagination/pagination.solid.tsx")

// ── Svelte：直接导入字符串（Svelte 不支持 TSX）─────────────────────
import {
  PaginationBasic as SvelteBasic,
  PaginationWithEllipsis as SvelteWithEllipsis,
  PaginationIconArrows as SvelteIconArrows,
  PaginationPrimaryActive as SveltePrimaryActive,
  PaginationSecondaryActive as SvelteSecondaryActive,
  PaginationBordered as SvelteBordered,
  PaginationRounded as SvelteRounded,
  PaginationEllipsisTooltip as SvelteEllipsisTooltip,
  PaginationUnderlineActive as SvelteUnderlineActive,
  PaginationCard as SvelteCard,
  PaginationNumberless as SvelteNumberless,
  PaginationNumberlessText as SvelteNumberlessText,
  PaginationMini as SvelteMini,
  PaginationPageSelect as SveltePageSelect,
  PaginationTable as SvelteTable,
} from "./pagination.svelte"

// ── 按函数名提取各框架单函数代码 ────────────────────────────────────
const r = (fn: string) => extractExportFn(paginationReactRaw, fn)
const v = (fn: string) => extractExportFn(paginationVueRaw, fn)
const s = (fn: string) => extractExportFn(paginationSolidRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const paginationDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: PaginationBasic,
    code: { React: r("PaginationBasic"), Vue: v("PaginationBasic"), Svelte: SvelteBasic, Solid: s("PaginationBasic") },
  },
  {
    id: "with-ellipsis",
    title: "With Ellipsis",
    component: PaginationWithEllipsis,
    code: {
      React: r("PaginationWithEllipsis"),
      Vue: v("PaginationWithEllipsis"),
      Svelte: SvelteWithEllipsis,
      Solid: s("PaginationWithEllipsis"),
    },
  },
  {
    id: "icon-arrows",
    title: "Icon Arrows",
    component: PaginationIconArrows,
    code: {
      React: r("PaginationIconArrows"),
      Vue: v("PaginationIconArrows"),
      Svelte: SvelteIconArrows,
      Solid: s("PaginationIconArrows"),
    },
  },
  {
    id: "primary-active",
    title: "Primary Active",
    component: PaginationPrimaryActive,
    code: {
      React: r("PaginationPrimaryActive"),
      Vue: v("PaginationPrimaryActive"),
      Svelte: SveltePrimaryActive,
      Solid: s("PaginationPrimaryActive"),
    },
  },
  {
    id: "secondary-active",
    title: "Secondary Active",
    component: PaginationSecondaryActive,
    code: {
      React: r("PaginationSecondaryActive"),
      Vue: v("PaginationSecondaryActive"),
      Svelte: SvelteSecondaryActive,
      Solid: s("PaginationSecondaryActive"),
    },
  },
  {
    id: "bordered",
    title: "Bordered",
    component: PaginationBordered,
    code: {
      React: r("PaginationBordered"),
      Vue: v("PaginationBordered"),
      Svelte: SvelteBordered,
      Solid: s("PaginationBordered"),
    },
  },
  {
    id: "rounded",
    title: "Rounded",
    component: PaginationRounded,
    code: {
      React: r("PaginationRounded"),
      Vue: v("PaginationRounded"),
      Svelte: SvelteRounded,
      Solid: s("PaginationRounded"),
    },
  },
  {
    id: "ellipsis-tooltip",
    title: "Ellipsis with Tooltip",
    component: PaginationEllipsisTooltip,
    code: {
      React: r("PaginationEllipsisTooltip"),
      Vue: v("PaginationEllipsisTooltip"),
      Svelte: SvelteEllipsisTooltip,
      Solid: s("PaginationEllipsisTooltip"),
    },
  },
  {
    id: "underline-active",
    title: "Underline Active",
    component: PaginationUnderlineActive,
    code: {
      React: r("PaginationUnderlineActive"),
      Vue: v("PaginationUnderlineActive"),
      Svelte: SvelteUnderlineActive,
      Solid: s("PaginationUnderlineActive"),
    },
  },
  {
    id: "card",
    title: "Card Pagination",
    component: PaginationCard,
    code: { React: r("PaginationCard"), Vue: v("PaginationCard"), Svelte: SvelteCard, Solid: s("PaginationCard") },
  },
  {
    id: "numberless",
    title: "Numberless",
    component: PaginationNumberless,
    code: {
      React: r("PaginationNumberless"),
      Vue: v("PaginationNumberless"),
      Svelte: SvelteNumberless,
      Solid: s("PaginationNumberless"),
    },
  },
  {
    id: "numberless-text",
    title: "Numberless with Text",
    component: PaginationNumberlessText,
    code: {
      React: r("PaginationNumberlessText"),
      Vue: v("PaginationNumberlessText"),
      Svelte: SvelteNumberlessText,
      Solid: s("PaginationNumberlessText"),
    },
  },
  {
    id: "mini",
    title: "Mini Pagination",
    component: PaginationMini,
    code: { React: r("PaginationMini"), Vue: v("PaginationMini"), Svelte: SvelteMini, Solid: s("PaginationMini") },
  },
  {
    id: "page-select",
    title: "With Page Select",
    component: PaginationPageSelect,
    code: {
      React: r("PaginationPageSelect"),
      Vue: v("PaginationPageSelect"),
      Svelte: SveltePageSelect,
      Solid: s("PaginationPageSelect"),
    },
  },
  {
    id: "table",
    title: "Table Pagination",
    component: PaginationTable,
    code: { React: r("PaginationTable"), Vue: v("PaginationTable"), Svelte: SvelteTable, Solid: s("PaginationTable") },
  },
]
