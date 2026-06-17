import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React components (for Preview rendering) ────────────────────────────────
import { ToggleDefault, ToggleVariants, ToggleSizes } from "./toggle"

// ── ?raw source strings (for code display) ──────────────────────────────────
const toggleReactRaw = readDemoFile("toggle/toggle.tsx")
const toggleVueRaw = readDemoFile("toggle/toggle.vue.tsx")
const toggleSolidRaw = readDemoFile("toggle/toggle.solid.tsx")

// ── Svelte: import strings directly (Svelte does not support TSX) ────────────
import {
  ToggleDefault as SvelteDefault,
  ToggleVariants as SvelteVariants,
  ToggleSizes as SvelteSizes,
} from "./toggle.svelte"

// ── Extract per-function code by name ───────────────────────────────────────
const r = (fn: string) => extractExportFn(toggleReactRaw, fn)
const v = (fn: string) => extractExportFn(toggleVueRaw, fn)
const s = (fn: string) => extractExportFn(toggleSolidRaw, fn)

// ── DemoConfig registry ──────────────────────────────────────────────────────
export const toggleDemos: DemoConfig[] = [
  {
    id: "default",
    title: "Default",
    component: ToggleDefault,
    code: { React: r("ToggleDefault"), Vue: v("ToggleDefault"), Svelte: SvelteDefault, Solid: s("ToggleDefault") },
  },
  {
    id: "variants",
    title: "Variants",
    component: ToggleVariants,
    code: { React: r("ToggleVariants"), Vue: v("ToggleVariants"), Svelte: SvelteVariants, Solid: s("ToggleVariants") },
  },
  {
    id: "sizes",
    title: "Sizes",
    component: ToggleSizes,
    code: { React: r("ToggleSizes"), Vue: v("ToggleSizes"), Svelte: SvelteSizes, Solid: s("ToggleSizes") },
  },
]
