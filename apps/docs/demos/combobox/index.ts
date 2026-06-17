import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React components (for Preview rendering) ─────────────────────────────────
import {
  ComboboxBasic,
  ComboboxGrouped,
  ComboboxDisabledOptions,
  ComboboxWithIcons,
  ComboboxCustomCheckIcon,
  ComboboxWithAddButton,
  ComboboxTimezone,
  ComboboxUsers,
  ComboboxCountryFlag,
  ComboboxMultiple,
  ComboboxMultipleExpandable,
  ComboboxMultipleCount,
  ComboboxSlideIn,
  ComboboxZoomIn,
} from "./combobox"

// ── ?raw source strings (for React / Solid tab region slicing) ───────────────
const comboboxReactRaw = readDemoFile("combobox/combobox.tsx")
const comboboxSolidRaw = readDemoFile("combobox/combobox.solid.tsx")

// ── Vue / Svelte SFC strings (direct import, no ?raw needed) ─────────────────
const comboboxVueRaw = readDemoFile("combobox/combobox.vue.tsx")
import {
  ComboboxBasic as SvelteBasic,
  ComboboxGrouped as SvelteGrouped,
  ComboboxDisabledOptions as SvelteDisabledOptions,
  ComboboxWithIcons as SvelteWithIcons,
  ComboboxCustomCheckIcon as SvelteCustomCheckIcon,
  ComboboxWithAddButton as SvelteWithAddButton,
  ComboboxTimezone as SvelteTimezone,
  ComboboxUsers as SvelteUsers,
  ComboboxCountryFlag as SvelteCountryFlag,
  ComboboxMultiple as SvelteMultiple,
  ComboboxMultipleExpandable as SvelteMultipleExpandable,
  ComboboxMultipleCount as SvelteMultipleCount,
  ComboboxSlideIn as SvelteSlideIn,
  ComboboxZoomIn as SvelteZoomIn,
} from "./combobox.svelte"

// ── Pre-extract React / Solid / Vue regions ───────────────────────────────────
const r = (fn: string) => extractExportFn(comboboxReactRaw, fn)
const s = (fn: string) => extractExportFn(comboboxSolidRaw, fn)
const v = (fn: string) => extractExportFn(comboboxVueRaw, fn)

// ── DemoConfig registry ───────────────────────────────────────────────────────
export const comboboxDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: ComboboxBasic,
    code: { React: r("ComboboxBasic"), Vue: v("ComboboxBasic"), Svelte: SvelteBasic, Solid: s("ComboboxBasic") },
  },
  {
    id: "grouped",
    title: "Option Groups",
    component: ComboboxGrouped,
    code: {
      React: r("ComboboxGrouped"),
      Vue: v("ComboboxGrouped"),
      Svelte: SvelteGrouped,
      Solid: s("ComboboxGrouped"),
    },
  },
  {
    id: "disabled-options",
    title: "Disabled Options",
    component: ComboboxDisabledOptions,
    code: {
      React: r("ComboboxDisabledOptions"),
      Vue: v("ComboboxDisabledOptions"),
      Svelte: SvelteDisabledOptions,
      Solid: s("ComboboxDisabledOptions"),
    },
  },
  {
    id: "with-icons",
    title: "With Icons",
    component: ComboboxWithIcons,
    code: {
      React: r("ComboboxWithIcons"),
      Vue: v("ComboboxWithIcons"),
      Svelte: SvelteWithIcons,
      Solid: s("ComboboxWithIcons"),
    },
  },
  {
    id: "custom-check-icon",
    title: "Custom Check Icon",
    component: ComboboxCustomCheckIcon,
    code: {
      React: r("ComboboxCustomCheckIcon"),
      Vue: v("ComboboxCustomCheckIcon"),
      Svelte: SvelteCustomCheckIcon,
      Solid: s("ComboboxCustomCheckIcon"),
    },
  },
  {
    id: "with-add-button",
    title: "With Add Button",
    component: ComboboxWithAddButton,
    code: {
      React: r("ComboboxWithAddButton"),
      Vue: v("ComboboxWithAddButton"),
      Svelte: SvelteWithAddButton,
      Solid: s("ComboboxWithAddButton"),
    },
  },
  {
    id: "timezone",
    title: "Timezone Selector",
    component: ComboboxTimezone,
    code: {
      React: r("ComboboxTimezone"),
      Vue: v("ComboboxTimezone"),
      Svelte: SvelteTimezone,
      Solid: s("ComboboxTimezone"),
    },
  },
  {
    id: "users",
    title: "User Selector",
    component: ComboboxUsers,
    code: {
      React: r("ComboboxUsers"),
      Vue: v("ComboboxUsers"),
      Svelte: SvelteUsers,
      Solid: s("ComboboxUsers"),
    },
  },
  {
    id: "country-flag",
    title: "Country Flag",
    component: ComboboxCountryFlag,
    code: {
      React: r("ComboboxCountryFlag"),
      Vue: v("ComboboxCountryFlag"),
      Svelte: SvelteCountryFlag,
      Solid: s("ComboboxCountryFlag"),
    },
  },
  {
    id: "multiple",
    title: "Multi-select (Chips)",
    component: ComboboxMultiple,
    code: {
      React: r("ComboboxMultiple"),
      Vue: v("ComboboxMultiple"),
      Svelte: SvelteMultiple,
      Solid: s("ComboboxMultiple"),
    },
  },
  {
    id: "multiple-expandable",
    title: "Multi-select Expandable",
    component: ComboboxMultipleExpandable,
    code: {
      React: r("ComboboxMultipleExpandable"),
      Vue: v("ComboboxMultipleExpandable"),
      Svelte: SvelteMultipleExpandable,
      Solid: s("ComboboxMultipleExpandable"),
    },
  },
  {
    id: "multiple-count",
    title: "Multi-select Count Badge",
    component: ComboboxMultipleCount,
    code: {
      React: r("ComboboxMultipleCount"),
      Vue: v("ComboboxMultipleCount"),
      Svelte: SvelteMultipleCount,
      Solid: s("ComboboxMultipleCount"),
    },
  },
  {
    id: "slide-in",
    title: "Slide-in Animation",
    component: ComboboxSlideIn,
    code: {
      React: r("ComboboxSlideIn"),
      Vue: v("ComboboxSlideIn"),
      Svelte: SvelteSlideIn,
      Solid: s("ComboboxSlideIn"),
    },
  },
  {
    id: "zoom-in",
    title: "Zoom-in Animation",
    component: ComboboxZoomIn,
    code: {
      React: r("ComboboxZoomIn"),
      Vue: v("ComboboxZoomIn"),
      Svelte: SvelteZoomIn,
      Solid: s("ComboboxZoomIn"),
    },
  },
]
