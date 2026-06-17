import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

// ── React 组件（用于 Preview 渲染） ─────────────────────────────────
import { AvatarSizes, AvatarShapeStyle, AvatarStatus, AvatarActionsBadges, AvatarGroups } from "./avatar"

// ── ?raw 源码字符串（React / Vue / Solid 按 region 切片） ────────────
const avatarReactRaw = readDemoFile("avatar/avatar.tsx")
const avatarVueRaw = readDemoFile("avatar/avatar.vue.tsx")
const avatarSolidRaw = readDemoFile("avatar/avatar.solid.tsx")

// ── Svelte SFC 字符串（.svelte.ts 直接导入，Svelte 不支持 TSX）───────
import {
  AvatarSizes as SvelteSizes,
  AvatarShapeStyle as SvelteShapeStyle,
  AvatarStatus as SvelteStatus,
  AvatarActionsBadges as SvelteActionsBadges,
  AvatarGroups as SvelteGroups,
} from "./avatar.svelte"

// ── 按 region 提取各框架代码 ─────────────────────────────────────────
const r = (fn: string) => extractExportFn(avatarReactRaw, fn)
const v = (fn: string) => extractExportFn(avatarVueRaw, fn)
const s = (fn: string) => extractExportFn(avatarSolidRaw, fn)

// ── DemoConfig 注册表 ────────────────────────────────────────────────
export const avatarDemos: DemoConfig[] = [
  {
    id: "sizes",
    title: "Sizes",
    component: AvatarSizes,
    code: { React: r("AvatarSizes"), Vue: v("AvatarSizes"), Svelte: SvelteSizes, Solid: s("AvatarSizes") },
  },
  {
    id: "shapeStyle",
    title: "Shape & Style",
    component: AvatarShapeStyle,
    code: {
      React: r("AvatarShapeStyle"),
      Vue: v("AvatarShapeStyle"),
      Svelte: SvelteShapeStyle,
      Solid: s("AvatarShapeStyle"),
    },
  },
  {
    id: "status",
    title: "Status Indicators",
    component: AvatarStatus,
    code: { React: r("AvatarStatus"), Vue: v("AvatarStatus"), Svelte: SvelteStatus, Solid: s("AvatarStatus") },
  },
  {
    id: "actionsBadges",
    title: "Actions & Badges",
    component: AvatarActionsBadges,
    code: {
      React: r("AvatarActionsBadges"),
      Vue: v("AvatarActionsBadges"),
      Svelte: SvelteActionsBadges,
      Solid: s("AvatarActionsBadges"),
    },
  },
  {
    id: "groups",
    title: "Groups",
    component: AvatarGroups,
    code: { React: r("AvatarGroups"), Vue: v("AvatarGroups"), Svelte: SvelteGroups, Solid: s("AvatarGroups") },
  },
]
