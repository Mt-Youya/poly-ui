import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// React components (for Preview rendering)
import { CalendarBasic, CalendarRange } from "./calendar"

// ?raw strings for React, Vue, Solid (webpack reads as text)
const calendarReactRaw = readDemoFile("calendar/calendar.tsx")
const calendarVueRaw = readDemoFile("calendar/calendar.vue.tsx")
const calendarSolidRaw = readDemoFile("calendar/calendar.solid.tsx")

// Svelte: direct string imports (no ?raw needed)
import { CalendarBasic as SvelteBasic, CalendarRange as SvelteRange } from "./calendar.svelte"

const r = (fn: string) => extractExportFn(calendarReactRaw, fn)
const v = (fn: string) => extractExportFn(calendarVueRaw, fn)
const s = (fn: string) => extractExportFn(calendarSolidRaw, fn)

export const calendarDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: CalendarBasic,
    code: { React: r("CalendarBasic"), Vue: v("CalendarBasic"), Svelte: SvelteBasic, Solid: s("CalendarBasic") },
  },
  {
    id: "range",
    title: "Range",
    component: CalendarRange,
    code: { React: r("CalendarRange"), Vue: v("CalendarRange"), Svelte: SvelteRange, Solid: s("CalendarRange") },
  },
]
