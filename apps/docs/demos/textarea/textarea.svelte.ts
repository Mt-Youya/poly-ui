/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const TextareaBasic = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
</script>

<Textarea placeholder="Type your message here." class="w-full max-w-xs" />`

export const TextareaWithLabel = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label>Your message</Label>
  <Textarea placeholder="Type your feedback here." />
</div>`

export const TextareaInvalid = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label>Invalid</Label>
  <Textarea aria-invalid placeholder="Type your feedback here." />
  <p class="text-destructive text-xs">Please provide useful feedback.</p>
</div>`

export const TextareaPlaceholder = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label>Placeholder</Label>
  <Textarea placeholder="Enter your message..." />
</div>`

export const TextareaDisabled = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label>Disabled</Label>
  <Textarea placeholder="Type your feedback here." disabled />
</div>`

export const TextareaReadOnly = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label>Read Only</Label>
  <Textarea class="read-only:bg-muted" value="Read only text" placeholder="Type your feedback here." readonly />
</div>`

export const TextareaWithButton = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"
  import { Button } from "@polyui/svelte/button"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label>With Button</Label>
  <Textarea placeholder="Type your feedback here." />
  <Button size="sm">Submit Feedback</Button>
</div>`

export const TextareaAutoGrow = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label>Auto Grow</Label>
  <Textarea placeholder="Type your feedback here." class="field-sizing-content max-h-30 min-h-0 resize-none py-1.75" />
</div>`

export const TextareaFilled = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label>Filled</Label>
  <Textarea class="bg-muted border-transparent shadow-none" placeholder="Type your feedback here." />
</div>`

export const TextareaSizes = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
</script>

<div class="w-full max-w-xs space-y-2">
  <Textarea class="min-h-10 py-1.5" placeholder="Small" />
  <Textarea placeholder="Medium" />
  <Textarea class="min-h-20 py-2.5" placeholder="Large" />
</div>`

export const TextareaNoResize = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label>No Resize</Label>
  <Textarea placeholder="Type your feedback here." class="[resize:none]" />
</div>`

export const TextareaStartIcon = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"
  import { Home } from "lucide-svelte"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label>Start Icon</Label>
  <div class="relative">
    <div class="text-muted-foreground pointer-events-none absolute top-2.5 left-0 flex items-center justify-center pl-3 peer-disabled:opacity-50">
      <Home class="size-4" />
      <span class="sr-only">Address</span>
    </div>
    <Textarea placeholder="Address" class="peer pl-9" />
  </div>
</div>`

export const TextareaEndIcon = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"
  import { Home } from "lucide-svelte"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label>End Icon</Label>
  <div class="relative">
    <div class="text-muted-foreground pointer-events-none absolute top-2.5 right-0 flex items-center justify-center pr-3 peer-disabled:opacity-50">
      <Home class="size-4" />
      <span class="sr-only">Address</span>
    </div>
    <Textarea placeholder="Address" class="peer pr-9" />
  </div>
</div>`

export const TextareaOverlappingLabel = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="relative w-full max-w-xs space-y-2">
  <Label class="bg-background text-foreground absolute top-0 left-2 z-10 block -translate-y-1/2 px-1 text-xs font-medium group-has-disabled:opacity-50">
    Overlapping Label
  </Label>
  <Textarea class="!bg-background" />
</div>`

export const TextareaFloatingLabel = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
</script>

<div class="group relative w-full max-w-xs space-y-2">
  <label class="origin-start text-muted-foreground/70 group-focus-within:text-foreground has-[+textarea:not(:placeholder-shown)]:text-foreground absolute top-0 block translate-y-2 cursor-text px-2 text-sm transition-all group-focus-within:pointer-events-none group-focus-within:-translate-y-1/2 group-focus-within:cursor-default group-focus-within:text-xs group-focus-within:font-medium has-[+textarea:not(:placeholder-shown)]:pointer-events-none has-[+textarea:not(:placeholder-shown)]:-translate-y-1/2 has-[+textarea:not(:placeholder-shown)]:cursor-default has-[+textarea:not(:placeholder-shown)]:text-xs has-[+textarea:not(:placeholder-shown)]:font-medium">
    <span class="bg-background inline-flex px-1">Floating Label</span>
  </label>
  <Textarea placeholder=" " class="!bg-background" />
</div>`

export const TextareaInsetLabel = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
</script>

<div class="border-input bg-background focus-within:border-ring focus-within:ring-ring/50 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40 has-aria-invalid:border-destructive relative w-full max-w-xs rounded-md border shadow-xs transition-[color,box-shadow] outline-none focus-within:ring-[3px] has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50">
  <label class="text-foreground block px-3 pt-1 text-xs font-medium">Inset Label</label>
  <textarea class="text-foreground placeholder:text-muted-foreground/70 flex min-h-14 w-full px-3 pb-2 text-sm focus-visible:outline-none" />
</div>`

export const TextareaCharacterCount = `<script lang="ts">
  import { Textarea } from "@polyui/svelte/textarea"
  import { Label } from "@polyui/svelte/label"

  let value = $state("")
  const MAX_LENGTH = 200
</script>

<div class="w-full max-w-xs space-y-2">
  <Label>Character Count</Label>
  <Textarea
    placeholder="Type your feedback here."
    bind:value
    maxlength={MAX_LENGTH}
  />
  <p class="text-muted-foreground text-xs">
    <span class="tabular-nums">{MAX_LENGTH - value.length}</span> characters left
  </p>
</div>`
