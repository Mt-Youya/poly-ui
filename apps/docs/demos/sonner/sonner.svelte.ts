/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const SonnerBasic = `<script lang="ts">
  import { toast } from "sonner"
  import { Button } from "@polyui/svelte/button"
</script>

<div class="flex flex-wrap gap-2">
  <Button variant="outline" onclick={() => toast("Action completed")}>Default</Button>
  <Button variant="outline" onclick={() => toast.success("Action completed")}>Success</Button>
  <Button variant="outline" onclick={() => toast.error("Error processing request")}>Error</Button>
  <Button variant="outline" onclick={() => toast.warning("Warning: check your input")}>Warning</Button>
  <Button variant="outline" onclick={() => toast.info("Info: note this detail")}>Info</Button>
</div>`

export const SonnerWithDescription = `<script lang="ts">
  import { toast } from "sonner"
  import { Button } from "@polyui/svelte/button"
</script>

<Button variant="outline" onclick={() => toast("Event Created", { description: "Monday, January 3rd at 6:00pm" })}>
  With Description
</Button>`

export const SonnerWithIcon = `<script lang="ts">
  import { toast } from "sonner"
  import { Truck } from "lucide-svelte"
  import { Button } from "@polyui/svelte/button"
</script>

<Button
  variant="outline"
  onclick={() => toast("Your order has been placed")}
>
  With Icon
</Button>`

export const SonnerClosable = `<script lang="ts">
  import { toast } from "sonner"
  import { Button } from "@polyui/svelte/button"
</script>

<Button variant="outline" onclick={() => toast("Action completed", { closeButton: true })}>
  Closable
</Button>`

export const SonnerWithAction = `<script lang="ts">
  import { toast } from "sonner"
  import { Button } from "@polyui/svelte/button"
</script>

<Button
  variant="outline"
  onclick={() => toast("Action completed", { action: { label: "Undo", onClick: () => console.log("Undo") } })}
>
  With Action
</Button>`

export const SonnerPromise = `<script lang="ts">
  import { toast } from "sonner"
  import { Button } from "@polyui/svelte/button"

  function firePromise() {
    const promise = () =>
      new Promise((resolve, reject) =>
        setTimeout(() => (Math.random() < 0.5 ? resolve("foo") : reject("fox")), 2000)
      )
    toast.promise(promise, {
      loading: "Loading...",
      success: "Promise resolved!",
      error: "Promise rejected.",
    })
  }
</script>

<Button variant="outline" onclick={firePromise}>Promise</Button>`

export const SonnerPositions = `<script lang="ts">
  import { toast } from "sonner"
  import { Button } from "@polyui/svelte/button"

  const positions = ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"] as const
</script>

<div class="grid grid-cols-2 gap-2">
  {#each positions as pos}
    <Button
      variant="outline"
      onclick={() => toast(pos.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase()), { position: pos })}
    >
      {pos.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
    </Button>
  {/each}
</div>`

export const SonnerSoft = `<script lang="ts">
  import { toast } from "sonner"
  import { Button } from "@polyui/svelte/button"
</script>

<div class="flex flex-wrap gap-2">
  <Button variant="outline" onclick={() => toast.info("Info: note this detail", { style: { "--normal-bg": "color-mix(in oklab, light-dark(var(--color-sky-600), var(--color-sky-400)) 10%, var(--background))", "--normal-text": "light-dark(var(--color-sky-600), var(--color-sky-400))", "--normal-border": "light-dark(var(--color-sky-600), var(--color-sky-400))" } })}>Soft Info</Button>
  <Button variant="outline" onclick={() => toast.success("Action completed", { style: { "--normal-bg": "color-mix(in oklab, light-dark(var(--color-green-600), var(--color-green-400)) 10%, var(--background))", "--normal-text": "light-dark(var(--color-green-600), var(--color-green-400))", "--normal-border": "light-dark(var(--color-green-600), var(--color-green-400))" } })}>Soft Success</Button>
  <Button variant="outline" onclick={() => toast.warning("Warning: check your input", { style: { "--normal-bg": "color-mix(in oklab, light-dark(var(--color-amber-600), var(--color-amber-400)) 10%, var(--background))", "--normal-text": "light-dark(var(--color-amber-600), var(--color-amber-400))", "--normal-border": "light-dark(var(--color-amber-600), var(--color-amber-400))" } })}>Soft Warning</Button>
  <Button variant="outline" onclick={() => toast.error("Error processing request", { style: { "--normal-bg": "color-mix(in oklab, var(--destructive) 10%, var(--background))", "--normal-text": "var(--destructive)", "--normal-border": "var(--destructive)" } })}>Soft Destructive</Button>
</div>`

export const SonnerOutline = `<script lang="ts">
  import { toast } from "sonner"
  import { Button } from "@polyui/svelte/button"
</script>

<div class="flex flex-wrap gap-2">
  <Button variant="outline" onclick={() => toast.info("Info: note this detail", { style: { "--normal-bg": "var(--background)", "--normal-text": "light-dark(var(--color-sky-600), var(--color-sky-400))", "--normal-border": "light-dark(var(--color-sky-600), var(--color-sky-400))" } })}>Outline Info</Button>
  <Button variant="outline" onclick={() => toast.success("Action completed", { style: { "--normal-bg": "var(--background)", "--normal-text": "light-dark(var(--color-green-600), var(--color-green-400))", "--normal-border": "light-dark(var(--color-green-600), var(--color-green-400))" } })}>Outline Success</Button>
  <Button variant="outline" onclick={() => toast.warning("Warning: check your input", { style: { "--normal-bg": "var(--background)", "--normal-text": "light-dark(var(--color-amber-600), var(--color-amber-400))", "--normal-border": "light-dark(var(--color-amber-600), var(--color-amber-400))" } })}>Outline Warning</Button>
  <Button variant="outline" onclick={() => toast.error("Error processing request", { style: { "--normal-bg": "var(--background)", "--normal-text": "var(--destructive)", "--normal-border": "var(--destructive)" } })}>Outline Destructive</Button>
</div>`

export const SonnerSolid = `<script lang="ts">
  import { toast } from "sonner"
  import { Button } from "@polyui/svelte/button"
</script>

<div class="flex flex-wrap gap-2">
  <Button variant="outline" onclick={() => toast.info("Info: note this detail", { style: { "--normal-bg": "light-dark(var(--color-sky-600), var(--color-sky-400))", "--normal-text": "var(--color-white)", "--normal-border": "light-dark(var(--color-sky-600), var(--color-sky-400))" } })}>Solid Info</Button>
  <Button variant="outline" onclick={() => toast.success("Action completed", { style: { "--normal-bg": "light-dark(var(--color-green-600), var(--color-green-400))", "--normal-text": "var(--color-white)", "--normal-border": "light-dark(var(--color-green-600), var(--color-green-400))" } })}>Solid Success</Button>
  <Button variant="outline" onclick={() => toast.warning("Warning: check your input", { style: { "--normal-bg": "light-dark(var(--color-amber-600), var(--color-amber-400))", "--normal-text": "var(--color-white)", "--normal-border": "light-dark(var(--color-amber-600), var(--color-amber-400))" } })}>Solid Warning</Button>
  <Button variant="outline" onclick={() => toast.error("Error processing request", { style: { "--normal-bg": "light-dark(var(--destructive), color-mix(in oklab, var(--destructive) 60%, var(--background)))", "--normal-text": "var(--color-white)", "--normal-border": "transparent" } })}>Solid Destructive</Button>
</div>`
