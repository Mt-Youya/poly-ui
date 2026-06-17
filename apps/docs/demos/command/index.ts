import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React components (for Preview rendering) ──────────────────────────────
import { CommandBasic, CommandWithShortcuts, CommandGroups, CommandWithDialog } from "./command"

// ── ?raw source strings (for code display) ────────────────────────────────
const commandReactRaw = readDemoFile("command/command.tsx")
const commandVueRaw = readDemoFile("command/command.vue.tsx")
const commandSolidRaw = readDemoFile("command/command.solid.tsx")

// ── Svelte: import strings directly (Svelte doesn't support TSX) ──────────
import {
  CommandBasic as SvelteBasic,
  CommandWithShortcuts as SvelteWithShortcuts,
  CommandGroups as SvelteGroups,
  CommandWithDialog as SvelteWithDialog,
} from "./command.svelte"

// ── Extract single function code per framework ────────────────────────────
const r = (fn: string) => extractExportFn(commandReactRaw, fn)
const v = (fn: string) => extractExportFn(commandVueRaw, fn)
const s = (fn: string) => extractExportFn(commandSolidRaw, fn)

// ── DemoConfig registry ───────────────────────────────────────────────────
export const commandDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: CommandBasic,
    code: {
      React: r("CommandBasic"),
      Vue: v("CommandBasic"),
      Svelte: SvelteBasic,
      Solid: s("CommandBasic"),
    },
  },
  {
    id: "with-shortcuts",
    title: "With Shortcuts",
    component: CommandWithShortcuts,
    code: {
      React: r("CommandWithShortcuts"),
      Vue: v("CommandWithShortcuts"),
      Svelte: SvelteWithShortcuts,
      Solid: s("CommandWithShortcuts"),
    },
  },
  {
    id: "groups",
    title: "Groups",
    component: CommandGroups,
    code: {
      React: r("CommandGroups"),
      Vue: v("CommandGroups"),
      Svelte: SvelteGroups,
      Solid: s("CommandGroups"),
    },
  },
  {
    id: "dialog",
    title: "Dialog",
    component: CommandWithDialog,
    code: {
      React: r("CommandWithDialog"),
      Vue: v("CommandWithDialog"),
      Svelte: SvelteWithDialog,
      Solid: s("CommandWithDialog"),
    },
  },
]
