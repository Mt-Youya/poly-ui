<script lang="ts">
  import { ToggleGroup } from "bits-ui"
  import { cn } from "@polyui/core/lib/utils"

  interface ToggleOption {
    value: string
    label?: string
    icon?: import("svelte").Snippet
    disabled?: boolean
  }

  interface Props {
    type?: "single" | "multiple"
    value?: string | string[]
    options?: ToggleOption[]
    size?: "sm" | "md" | "lg"
    variant?: "default" | "outline"
    class?: string
    onValueChange?: (value: string | string[]) => void
    [key: string]: unknown
  }

  let {
    type = "single",
    value = $bindable(type === "multiple" ? [] : ""),
    options = [],
    size = "md",
    variant = "outline",
    class: className,
    onValueChange,
    ...rest
  }: Props = $props()

  const sizeClass = {
    sm: "h-7 px-2 text-xs",
    md: "h-9 px-3 text-sm",
    lg: "h-11 px-4 text-base",
  }
</script>

<ToggleGroup.Root
  {type}
  bind:value
  onValueChange={onValueChange}
  class={cn(
    "inline-flex items-center gap-1 rounded-md",
    variant === "outline" && "border border-border p-0.5",
    className
  )}
  {...rest}
>
  {#each options as option}
    <ToggleGroup.Item
      value={option.value}
      disabled={option.disabled}
      aria-label={option.label}
      class={cn(
        "inline-flex items-center justify-center gap-1.5 rounded font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "disabled:pointer-events-none disabled:opacity-50",
        "data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-sm",
        "data-[state=off]:text-muted-foreground data-[state=off]:hover:bg-accent data-[state=off]:hover:text-foreground",
        sizeClass[size]
      )}
    >
      {#if option.icon}
        {@render option.icon()}
      {/if}
      {#if option.label}
        <span>{option.label}</span>
      {/if}
    </ToggleGroup.Item>
  {/each}
</ToggleGroup.Root>
