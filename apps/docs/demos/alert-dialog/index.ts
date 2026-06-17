import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// React components (for Preview rendering)
import { AlertDialogUsage, AlertDialogDestructive, AlertDialogWithMedia } from "./alert-dialog"

// ?raw strings for React, Vue, Solid (webpack reads as text)
const alertDialogReactRaw = readDemoFile("alert-dialog/alert-dialog.tsx")
const alertDialogVueRaw = readDemoFile("alert-dialog/alert-dialog.vue.tsx")
const alertDialogSolidRaw = readDemoFile("alert-dialog/alert-dialog.solid.tsx")

// Svelte: direct string imports (no ?raw needed)
import {
  AlertDialogUsage as SvelteUsage,
  AlertDialogDestructive as SvelteDestructive,
  AlertDialogWithMedia as SvelteWithMedia,
} from "./alert-dialog.svelte"

const r = (fn: string) => extractExportFn(alertDialogReactRaw, fn)
const v = (fn: string) => extractExportFn(alertDialogVueRaw, fn)
const s = (fn: string) => extractExportFn(alertDialogSolidRaw, fn)

export const alertDialogDemos: DemoConfig[] = [
  {
    id: "usage",
    title: "Usage",
    descriptionKey: "pages.alertDialog.usageDescription",
    component: AlertDialogUsage,
    code: {
      React: r("AlertDialogUsage"),
      Vue: v("AlertDialogUsage"),
      Svelte: SvelteUsage,
      Solid: s("AlertDialogUsage"),
    },
  },
  {
    id: "destructive",
    title: "Destructive",
    descriptionKey: "pages.alertDialog.destructiveDescription",
    component: AlertDialogDestructive,
    code: {
      React: r("AlertDialogDestructive"),
      Vue: v("AlertDialogDestructive"),
      Svelte: SvelteDestructive,
      Solid: s("AlertDialogDestructive"),
    },
  },
  {
    id: "withMedia",
    title: "With Media",
    descriptionKey: "pages.alertDialog.withMediaDescription",
    component: AlertDialogWithMedia,
    code: {
      React: r("AlertDialogWithmedia"),
      Vue: v("AlertDialogWithmedia"),
      Svelte: SvelteWithMedia,
      Solid: s("AlertDialogWithmedia"),
    },
  },
]
