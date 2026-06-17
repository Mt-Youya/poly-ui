import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

import {
  SonnerBasic,
  SonnerWithDescription,
  SonnerWithIcon,
  SonnerClosable,
  SonnerWithAction,
  SonnerPromise,
  SonnerPositions,
  SonnerSoft,
  SonnerOutline,
  SonnerSolid,
} from "./sonner"

const sonnerReactRaw = readDemoFile("sonner/sonner.tsx")
const sonnerVueRaw = readDemoFile("sonner/sonner.vue.tsx")
const sonnerSolidRaw = readDemoFile("sonner/sonner.solid.tsx")

import {
  SonnerBasic as SvelteBasic,
  SonnerWithDescription as SvelteWithDescription,
  SonnerWithIcon as SvelteWithIcon,
  SonnerClosable as SvelteClosable,
  SonnerWithAction as SvelteWithAction,
  SonnerPromise as SveltePromise,
  SonnerPositions as SveltePositions,
  SonnerSoft as SvelteSoft,
  SonnerOutline as SvelteOutline,
  SonnerSolid as SvelteSolid,
} from "./sonner.svelte"

const r = (fn: string) => extractExportFn(sonnerReactRaw, fn)
const v = (fn: string) => extractExportFn(sonnerVueRaw, fn)
const s = (fn: string) => extractExportFn(sonnerSolidRaw, fn)

export const sonnerDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic Types",
    component: SonnerBasic,
    code: { React: r("SonnerBasic"), Vue: v("SonnerBasic"), Svelte: SvelteBasic, Solid: s("SonnerBasic") },
  },
  {
    id: "with-description",
    title: "With Description",
    component: SonnerWithDescription,
    code: {
      React: r("SonnerWithDescription"),
      Vue: v("SonnerWithDescription"),
      Svelte: SvelteWithDescription,
      Solid: s("SonnerWithDescription"),
    },
  },
  {
    id: "with-icon",
    title: "With Icon",
    component: SonnerWithIcon,
    code: { React: r("SonnerWithIcon"), Vue: v("SonnerWithIcon"), Svelte: SvelteWithIcon, Solid: s("SonnerWithIcon") },
  },
  {
    id: "closable",
    title: "Closable",
    component: SonnerClosable,
    code: { React: r("SonnerClosable"), Vue: v("SonnerClosable"), Svelte: SvelteClosable, Solid: s("SonnerClosable") },
  },
  {
    id: "with-action",
    title: "With Action",
    component: SonnerWithAction,
    code: {
      React: r("SonnerWithAction"),
      Vue: v("SonnerWithAction"),
      Svelte: SvelteWithAction,
      Solid: s("SonnerWithAction"),
    },
  },
  {
    id: "promise",
    title: "Promise",
    component: SonnerPromise,
    code: { React: r("SonnerPromise"), Vue: v("SonnerPromise"), Svelte: SveltePromise, Solid: s("SonnerPromise") },
  },
  {
    id: "positions",
    title: "Positions",
    component: SonnerPositions,
    code: {
      React: r("SonnerPositions"),
      Vue: v("SonnerPositions"),
      Svelte: SveltePositions,
      Solid: s("SonnerPositions"),
    },
  },
  {
    id: "soft",
    title: "Soft",
    component: SonnerSoft,
    code: { React: r("SonnerSoft"), Vue: v("SonnerSoft"), Svelte: SvelteSoft, Solid: s("SonnerSoft") },
  },
  {
    id: "outline",
    title: "Outline",
    component: SonnerOutline,
    code: { React: r("SonnerOutline"), Vue: v("SonnerOutline"), Svelte: SvelteOutline, Solid: s("SonnerOutline") },
  },
  {
    id: "solid",
    title: "Solid",
    component: SonnerSolid,
    code: { React: r("SonnerSolid"), Vue: v("SonnerSolid"), Svelte: SvelteSolid, Solid: s("SonnerSolid") },
  },
]
