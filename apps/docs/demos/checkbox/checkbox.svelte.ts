/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const CheckboxBasic = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="flex items-center gap-2">
  <Checkbox id="basic" />
  <Label for="basic">Accept terms and conditions</Label>
</div>`

export const CheckboxSizes = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
</script>

<div class="flex items-center gap-3">
  <Checkbox defaultChecked aria-label="Size default" />
  <Checkbox class="size-5" defaultChecked aria-label="Size medium" />
  <Checkbox class="size-6" defaultChecked aria-label="Size large" />
</div>`

export const CheckboxDescription = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="flex items-start gap-2">
  <Checkbox id="desc" defaultChecked class="mt-0.5" />
  <div class="grid gap-1.5">
    <Label for="desc" class="leading-4">
      Accept terms and conditions
    </Label>
    <p class="text-muted-foreground text-xs">
      By clicking this checkbox, you agree to the terms and conditions.
    </p>
  </div>
</div>`

export const CheckboxHorizontalGroup = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"

  const technologies = ["React", "Next.js", "Remix"]
</script>

<div class="space-y-4">
  <Label class="font-semibold">Technologies</Label>
  <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
    {#each technologies as label}
      <div class="flex items-center gap-2">
        <Checkbox id="tech-{label}" />
        <Label for="tech-{label}">{label}</Label>
      </div>
    {/each}
  </div>
</div>`

export const CheckboxColors = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
</script>

<div class="flex items-center gap-3">
  <Checkbox
    defaultChecked
    class="data-checked:bg-destructive! data-checked:border-destructive focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40"
    aria-label="Color destructive"
  />
  <Checkbox
    defaultChecked
    class="data-checked:border-sky-600 data-checked:bg-sky-600 focus-visible:ring-sky-600/20 dark:data-checked:border-sky-400 dark:data-checked:bg-sky-400 dark:focus-visible:ring-sky-400/40"
    aria-label="Color info"
  />
  <Checkbox
    defaultChecked
    class="data-checked:border-green-600 data-checked:bg-green-600 focus-visible:ring-green-600/20 dark:data-checked:border-green-400 dark:data-checked:bg-green-400 dark:focus-visible:ring-green-400/40"
    aria-label="Color success"
  />
</div>`

export const CheckboxIndeterminate = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"

  let state: "unchecked" | "indeterminate" | "checked" = $state("indeterminate")

  function cycle() {
    state = state === "unchecked" ? "indeterminate" : state === "indeterminate" ? "checked" : "unchecked"
  }
</script>

<div class="flex items-center gap-2">
  <div
    role="checkbox"
    aria-checked={state === "indeterminate" ? "mixed" : state === "checked"}
    tabindex="0"
    onclick={cycle}
    onkeydown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); cycle() } }}
    class="peer relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-input transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50
      {state === 'checked' || state === 'indeterminate' ? 'border-primary bg-primary text-primary-foreground' : ''}"
  >
    {#if state === "indeterminate"}
      <span class="block h-px w-2.5 rounded-full bg-current"></span>
    {/if}
    {#if state === "checked"}
      <svg viewBox="0 0 14 14" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="2,7 5.5,10.5 12,3" />
      </svg>
    {/if}
  </div>
  <Label onclick={cycle}>Indeterminate checkbox</Label>
</div>`

export const CheckboxDashed = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="flex items-center gap-2">
  <Checkbox id="dashed" class="border-primary border-dashed" />
  <Label for="dashed">Accept terms and conditions</Label>
</div>`

export const CheckboxTodo = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"

  let checked = $state(true)
</script>

<div class="flex items-center gap-2">
  <Checkbox id="todo" bind:checked />
  <Label for="todo" class={checked ? "line-through text-muted-foreground" : ""}>
    Simple todo list item
  </Label>
</div>`

export const CheckboxBadge = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Badge } from "@polyui/svelte/badge"

  const snacks = ["Burger", "Pizza", "Drinks"]
  let selected = $state(["Burger", "Pizza"])

  function toggle(label: string, checked: boolean) {
    selected = checked ? [...selected, label] : selected.filter((item) => item !== label)
  }
</script>

<div class="flex items-center gap-2">
  {#each snacks as label}
    <Badge variant="secondary" class="relative gap-2 rounded-sm px-3 py-1.5">
      <Checkbox
        id="snack-{label}"
        checked={selected.includes(label)}
        onCheckedChange={(c) => toggle(label, c)}
        class="data-unchecked:hidden"
      />
      <label for="snack-{label}" class="cursor-pointer select-none after:absolute after:inset-0">
        {label}
      </label>
    </Badge>
  {/each}
</div>`

export const CheckboxVerticalGroup = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"
  import { Apple, Cherry, Grape } from "lucide-svelte"

  const fruits = [
    { label: "Apple", icon: Apple },
    { label: "Cherry", icon: Cherry },
    { label: "Grape", icon: Grape },
  ]
</script>

<div class="space-y-4">
  <Label class="font-semibold">Favorite Fruits</Label>
  <div class="flex flex-col gap-4">
    {#each fruits as { label, icon: Icon }}
      <div class="flex items-center gap-2">
        <Checkbox id="fruit-{label}" />
        <Label for="fruit-{label}" class="flex items-center gap-1.5">
          <Icon class="size-4" aria-hidden="true" />
          {label}
        </Label>
      </div>
    {/each}
  </div>
</div>`

export const CheckboxCustomIcons = `<script lang="ts">
  import { Heart, Star, Circle } from "lucide-svelte"

  let heart = $state(true)
  let star = $state(true)
  let circle = $state(true)
</script>

<div class="flex items-center gap-3">
  <button
    role="checkbox"
    aria-checked={heart}
    onclick={() => (heart = !heart)}
    class="focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-3"
    aria-label="Heart"
  >
    <Heart class="size-6 stroke-1 {heart ? 'fill-destructive stroke-destructive' : ''}" />
  </button>
  <button
    role="checkbox"
    aria-checked={star}
    onclick={() => (star = !star)}
    class="focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-3"
    aria-label="Star"
  >
    <Star class="size-6 stroke-1 {star ? 'fill-amber-500 stroke-amber-500 dark:fill-amber-400 dark:stroke-amber-400' : ''}" />
  </button>
  <button
    role="checkbox"
    aria-checked={circle}
    onclick={() => (circle = !circle)}
    class="focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-3"
    aria-label="Circle"
  >
    <Circle class="size-6 stroke-1 {circle ? 'fill-green-600 stroke-green-600 dark:fill-green-400 dark:stroke-green-400' : ''}" />
  </button>
</div>`

export const CheckboxFilledIcons = `<script lang="ts">
  import { CircleCheck } from "lucide-svelte"

  const items = [
    { color: "bg-destructive", ringColor: "focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40" },
    { color: "bg-sky-600 dark:bg-sky-400", ringColor: "focus-visible:ring-sky-600/20 dark:focus-visible:ring-sky-400/40" },
    { color: "bg-green-600 dark:bg-green-400", ringColor: "focus-visible:ring-green-600/20 dark:focus-visible:ring-green-400/40" },
  ]
  let checked = $state([true, true, true])
</script>

<div class="flex items-center gap-2">
  {#each items as item, i}
    <button
      role="checkbox"
      aria-checked={checked[i]}
      onclick={() => { checked[i] = !checked[i] }}
      class="flex size-7 shrink-0 items-center justify-center rounded-full shadow-xs outline-none focus-visible:ring-3 {item.color} {item.ringColor} {!checked[i] ? 'opacity-40' : ''}"
      aria-label="Color {i + 1}"
    >
      {#if checked[i]}
        <CircleCheck class="size-5 fill-white stroke-current" />
      {/if}
    </button>
  {/each}
</div>`

export const CheckboxCard = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"

  let autoStart = $state(true)
  let autoUpdate = $state(false)
</script>

<div class="space-y-2">
  <label class="hover:bg-accent/50 flex cursor-pointer items-start gap-2 rounded-lg border p-3 transition-colors {autoStart ? 'border-blue-600 bg-blue-50 dark:border-blue-900 dark:bg-blue-950' : ''}">
    <Checkbox
      bind:checked={autoStart}
      class="data-checked:border-blue-600 data-checked:bg-blue-600 dark:data-checked:border-blue-700 dark:data-checked:bg-blue-700"
    />
    <div class="grid gap-1.5">
      <p class="text-sm font-medium leading-none">Auto Start</p>
      <p class="text-muted-foreground text-sm">Starting with your OS.</p>
    </div>
  </label>
  <label class="hover:bg-accent/50 flex cursor-pointer items-start gap-2 rounded-lg border p-3 transition-colors {autoUpdate ? 'border-blue-600 bg-blue-50 dark:border-blue-900 dark:bg-blue-950' : ''}">
    <Checkbox
      bind:checked={autoUpdate}
      class="data-checked:border-blue-600 data-checked:bg-blue-600 dark:data-checked:border-blue-700 dark:data-checked:bg-blue-700"
    />
    <div class="grid gap-1.5">
      <p class="text-sm font-medium leading-none">Auto update</p>
      <p class="text-muted-foreground text-sm">Download and install new version</p>
    </div>
  </label>
</div>`

export const CheckboxListGroup = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"
  import { Code, ChartPie, Palette } from "lucide-svelte"

  const skills = [
    { label: "Web Development", icon: Code },
    { label: "Data Analysis", icon: ChartPie },
    { label: "Graphic Design", icon: Palette },
  ]
</script>

<ul class="flex w-full flex-col divide-y rounded-md border">
  {#each skills as { label, icon: Icon }}
    <li>
      <Label for="skill-{label}" class="flex cursor-pointer items-center justify-between gap-2 px-5 py-3">
        <span class="flex items-center gap-2">
          <Icon class="size-4" />
          {label}
        </span>
        <Checkbox id="skill-{label}" />
      </Label>
    </li>
  {/each}
</ul>`

export const CheckboxTree = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"

  const items = ["Child 1", "Child 2", "Child 3"]
  let selected = $state(["Child 1", "Child 2"])

  $derived const parentState = selected.length === 0 ? false : selected.length === items.length ? true : "mixed"

  function toggleParent() {
    selected = parentState === true ? [] : [...items]
  }

  function toggleChild(item: string) {
    selected = selected.includes(item) ? selected.filter((i) => i !== item) : [...selected, item]
  }
</script>

<div class="space-y-2">
  <div class="flex items-center gap-2">
    <div
      role="checkbox"
      aria-checked={parentState === "mixed" ? "mixed" : parentState}
      tabindex="0"
      onclick={toggleParent}
      onkeydown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggleParent() } }}
      class="relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-input transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50
        {parentState === true || parentState === 'mixed' ? 'border-primary bg-primary text-primary-foreground' : ''}"
    >
      {#if parentState === "mixed"}
        <span class="block h-px w-2.5 rounded-full bg-current"></span>
      {/if}
      {#if parentState === true}
        <svg viewBox="0 0 14 14" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="2,7 5.5,10.5 12,3" />
        </svg>
      {/if}
    </div>
    <Label onclick={toggleParent} class="cursor-pointer">Select all</Label>
  </div>
  <div class="ml-6 space-y-2">
    {#each items as item}
      <div class="flex items-center gap-2">
        <Checkbox
          id="tree-{item}"
          checked={selected.includes(item)}
          onCheckedChange={() => toggleChild(item)}
        />
        <Label for="tree-{item}">{item}</Label>
      </div>
    {/each}
  </div>
</div>`

export const CheckboxForm = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"
  import { Button } from "@polyui/svelte/button"

  let checked = $state(true)
</script>

<div class="flex items-start gap-2">
  <Checkbox id="form-cb" bind:checked class="mt-0.5" />
  <div class="grid gap-2">
    <Label for="form-cb" class="leading-4">Accept terms and conditions</Label>
    <p class="text-muted-foreground text-xs">
      By clicking this checkbox, you agree to the terms and conditions.
    </p>
    <div class="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onclick={() => (checked = false)}>Reset</Button>
      <Button size="sm">Submit</Button>
    </div>
  </div>
</div>`

export const CheckboxAnimated = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="flex items-center gap-2">
  <Checkbox id="animated" defaultChecked class="transition-all duration-200" />
  <Label for="animated">Animated checkbox</Label>
</div>`

export const CheckboxAnimatedTodo = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"

  let checked = $state(true)
</script>

<div class="flex items-center gap-2">
  <Checkbox
    id="animated-todo"
    bind:checked
    class="rounded-full data-checked:border-blue-500 data-checked:bg-blue-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
  />
  <Label
    for="animated-todo"
    class="relative transition-all duration-500 {checked ? 'text-muted-foreground line-through' : ''}"
  >
    Animated todo list item
  </Label>
</div>`

export const CheckboxConfetti = `<script lang="ts">
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"

  let showConfetti = $state(false)
  const colors = ["#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF"]

  function handleChange(checked: boolean) {
    if (checked) {
      showConfetti = true
      setTimeout(() => (showConfetti = false), 800)
    }
  }

  const particles = Array.from({ length: 12 }).map((_, i) => ({
    angle: (i / 12) * Math.PI * 2,
    distance: 30 + (i % 3) * 10,
    color: colors[i % colors.length],
    delay: i * 40,
  }))
</script>

<div class="relative flex items-center gap-2">
  <Checkbox id="confetti" onCheckedChange={handleChange} />
  <Label for="confetti">Check to see magic</Label>
  {#if showConfetti}
    <div class="pointer-events-none absolute inset-0">
      {#each particles as p}
        <span
          class="absolute size-1.5 rounded-full"
          style="background-color: {p.color}; left: 50%; top: 50%;
            transform: translate({Math.cos(p.angle) * p.distance}px, {Math.sin(p.angle) * p.distance}px);
            animation: confetti-pop 0.6s ease-out forwards;
            animation-delay: {p.delay}ms; opacity: 0;"
        ></span>
      {/each}
    </div>
  {/if}
</div>

<style>
  @keyframes confetti-pop {
    0% { transform: translate(0, 0) scale(0); opacity: 0; }
    50% { opacity: 1; }
    100% { opacity: 0; }
  }
</style>`
