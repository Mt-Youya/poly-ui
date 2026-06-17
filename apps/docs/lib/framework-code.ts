/* ── 框架代码片段数据层 ────────────────────────────────────────────
   Hero 代码面板：展示同一登录卡在四个框架中的写法。
   props 完全一致；语法/import/事件绑定体现各框架差异。
   Dialog 区块（Section ⑤）展示更复杂的交互组件对比。
─────────────────────────────────────────────────────────────── */

export type Framework = "react" | "vue" | "svelte" | "solid"

export const FRAMEWORK_LABELS: Record<Framework, string> = {
  react: "React",
  vue: "Vue",
  svelte: "Svelte",
  solid: "Solid",
}

/* ── Hero：登录卡代码片段 ─────────────────────────────────────── */
export const LOGIN_CARD_CODE: Record<Framework, { lines: CodeLine[] }> = {
  react: {
    lines: [
      { type: "comment", text: "// @polyui/react" },
      { type: "keyword", text: "import { Card, CardHeader, CardContent," },
      { type: "keyword", text: '         Input, Button, Label } from "@polyui/react"' },
      { type: "plain", text: "" },
      { type: "keyword", text: "export function" },
      { type: "plain", text: " LoginCard() {" },
      { type: "plain", text: "  return (" },
      { type: "tag", text: "    <Card>" },
      { type: "tag", text: "      <CardHeader>" },
      { type: "plain", text: "        <h2>Sign in</h2>" },
      { type: "tag", text: "      </CardHeader>" },
      { type: "tag", text: "      <CardContent>" },
      { type: "plain", text: "        <Label>Email</Label>" },
      { type: "prop", text: '        <Input type="email" placeholder="you@example.com" />' },
      { type: "plain", text: "        <Label>Password</Label>" },
      { type: "prop", text: '        <Input type="password" />' },
      { type: "prop", text: '        <Button variant="default">Sign in</Button>' },
      { type: "tag", text: "      </CardContent>" },
      { type: "tag", text: "    </Card>" },
      { type: "plain", text: "  )" },
      { type: "plain", text: "}" },
    ],
  },
  vue: {
    lines: [
      { type: "comment", text: "<!-- @polyui/vue -->" },
      { type: "tag", text: "<script setup>" },
      { type: "keyword", text: "import { Card, CardHeader, CardContent," },
      { type: "keyword", text: "         Input, Button, Label } from '@polyui/vue'" },
      { type: "tag", text: "</script>" },
      { type: "plain", text: "" },
      { type: "tag", text: "<template>" },
      { type: "tag", text: "  <Card>" },
      { type: "tag", text: "    <CardHeader>" },
      { type: "plain", text: "      <h2>Sign in</h2>" },
      { type: "tag", text: "    </CardHeader>" },
      { type: "tag", text: "    <CardContent>" },
      { type: "plain", text: "      <Label>Email</Label>" },
      { type: "prop", text: '      <Input type="email" placeholder="you@example.com" />' },
      { type: "plain", text: "      <Label>Password</Label>" },
      { type: "prop", text: '      <Input type="password" />' },
      { type: "prop", text: '      <Button variant="default">Sign in</Button>' },
      { type: "tag", text: "    </CardContent>" },
      { type: "tag", text: "  </Card>" },
      { type: "tag", text: "</template>" },
    ],
  },
  svelte: {
    lines: [
      { type: "comment", text: "<!-- @polyui/svelte -->" },
      { type: "tag", text: "<script>" },
      { type: "keyword", text: "  import { Card, CardHeader, CardContent," },
      { type: "keyword", text: "           Input, Button, Label } from '@polyui/svelte'" },
      { type: "tag", text: "</script>" },
      { type: "plain", text: "" },
      { type: "tag", text: "<Card>" },
      { type: "tag", text: "  <CardHeader>" },
      { type: "plain", text: "    <h2>Sign in</h2>" },
      { type: "tag", text: "  </CardHeader>" },
      { type: "tag", text: "  <CardContent>" },
      { type: "plain", text: "    <Label>Email</Label>" },
      { type: "prop", text: '    <Input type="email" placeholder="you@example.com" />' },
      { type: "plain", text: "    <Label>Password</Label>" },
      { type: "prop", text: '    <Input type="password" />' },
      { type: "prop", text: '    <Button variant="default">Sign in</Button>' },
      { type: "tag", text: "  </CardContent>" },
      { type: "tag", text: "</Card>" },
    ],
  },
  solid: {
    lines: [
      { type: "comment", text: "// @polyui/solid" },
      { type: "keyword", text: "import { Card, CardHeader, CardContent," },
      { type: "keyword", text: "         Input, Button, Label } from '@polyui/solid'" },
      { type: "plain", text: "" },
      { type: "keyword", text: "export function" },
      { type: "plain", text: " LoginCard() {" },
      { type: "plain", text: "  return (" },
      { type: "tag", text: "    <Card>" },
      { type: "tag", text: "      <CardHeader>" },
      { type: "plain", text: "        <h2>Sign in</h2>" },
      { type: "tag", text: "      </CardHeader>" },
      { type: "tag", text: "      <CardContent>" },
      { type: "plain", text: "        <Label>Email</Label>" },
      { type: "prop", text: '        <Input type="email" placeholder="you@example.com" />' },
      { type: "plain", text: "        <Label>Password</Label>" },
      { type: "prop", text: '        <Input type="password" />' },
      { type: "prop", text: '        <Button variant="default">Sign in</Button>' },
      { type: "tag", text: "      </CardContent>" },
      { type: "tag", text: "    </Card>" },
      { type: "plain", text: "  )" },
      { type: "plain", text: "}" },
    ],
  },
}

/* ── Section ⑤：Dialog 组件四框架对比 ─────────────────────────── */
export const DIALOG_CODE: Record<Framework, string> = {
  react: `// @polyui/react
import { Dialog, DialogContent, DialogTitle, Button } from "@polyui/react"

function ConfirmDelete({ open, onClose }) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogTitle>Delete item</DialogTitle>
        <p>This action cannot be undone.</p>
        // ← variant, DialogTitle, open: same in all 4
        <Button variant="destructive" onClick={onClose}>
          Confirm
        </Button>
      </DialogContent>
    </Dialog>
  )
}`,

  vue: `<!-- @polyui/vue -->
<script setup>
import { Dialog, DialogContent, DialogTitle, Button } from "@polyui/vue"
const props = defineProps(['open'])
const emit = defineEmits(['update:open'])
</script>

<template>
  <Dialog :open="open" @update:open="emit('update:open', $event)">
    <DialogContent>
      <DialogTitle>Delete item</DialogTitle>
      <p>This action cannot be undone.</p>
      <!-- ← variant, DialogTitle, open: same in all 4 -->
      <Button variant="destructive" @click="emit('update:open', false)">
        Confirm
      </Button>
    </DialogContent>
  </Dialog>
</template>`,

  svelte: `<!-- @polyui/svelte -->
<script>
  import { Dialog, DialogContent, DialogTitle, Button } from "@polyui/svelte"
  export let open = false
</script>

<Dialog bind:open>
  <DialogContent>
    <DialogTitle>Delete item</DialogTitle>
    <p>This action cannot be undone.</p>
    <!-- ← variant, DialogTitle, open: same in all 4 -->
    <Button variant="destructive" onclick={() => open = false}>
      Confirm
    </Button>
  </DialogContent>
</Dialog>`,

  solid: `// @polyui/solid
import { Dialog, DialogContent, DialogTitle, Button } from "@polyui/solid"

function ConfirmDelete(props) {
  return (
    <Dialog open={props.open()} onOpenChange={props.onClose}>
      <DialogContent>
        <DialogTitle>Delete item</DialogTitle>
        <p>This action cannot be undone.</p>
        // ← variant, DialogTitle, open: same in all 4
        <Button variant="destructive" onClick={props.onClose}>
          Confirm
        </Button>
      </DialogContent>
    </Dialog>
  )
}`,
}

/* ── 安装命令 ─────────────────────────────────────────────────── */
export const INSTALL_COMMANDS: Record<string, string> = {
  next: "pnpm dlx polyui init --framework next\npnpm dlx polyui add button card dialog",
  nuxt: "pnpm dlx polyui init --framework nuxt\npnpm dlx polyui add button card dialog",
  sveltekit: "pnpm dlx polyui init --framework sveltekit\npnpm dlx polyui add button card dialog",
  solidstart: "pnpm dlx polyui init --framework solidstart\npnpm dlx polyui add button card dialog",
}

/* ── 类型 ────────────────────────────────────────────────────── */
export type CodeLineType = "keyword" | "tag" | "prop" | "comment" | "plain" | "string"
export interface CodeLine {
  type: CodeLineType
  text: string
}

/* ── 主题预设 ─────────────────────────────────────────────────── */
export interface ThemePreset {
  id: string
  label: string
  hue: number
  chroma: number
  lightnessDark: number
  lightnessLight: number
}

export const THEME_PRESETS: ThemePreset[] = [
  { id: "amber", label: "Amber", hue: 55, chroma: 0.18, lightnessDark: 72, lightnessLight: 48 },
  { id: "violet", label: "Violet", hue: 265, chroma: 0.22, lightnessDark: 68, lightnessLight: 45 },
  { id: "teal", label: "Teal", hue: 185, chroma: 0.2, lightnessDark: 72, lightnessLight: 50 },
  { id: "rose", label: "Rose", hue: 10, chroma: 0.22, lightnessDark: 70, lightnessLight: 48 },
  { id: "lime", label: "Lime", hue: 125, chroma: 0.2, lightnessDark: 72, lightnessLight: 48 },
]
