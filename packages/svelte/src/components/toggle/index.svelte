<script lang="ts">
  import { Toggle } from "bits-ui"
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    pressed?: boolean
    size?: "sm" | "md" | "lg"
    variant?: "default" | "outline"
    disabled?: boolean
    class?: string
    children?: import("svelte").Snippet
    onPressedChange?: (pressed: boolean) => void
    [key: string]: unknown
  }

  let {
    pressed = $bindable(false),
    size = "md",
    variant = "default",
    disabled = false,
    class: className,
    children,
    onPressedChange,
    ...rest
  }: Props = $props()

  const sizeClass = {
    sm: "h-7 min-w-7 px-2 text-xs",
    md: "h-9 min-w-9 px-3 text-sm",
    lg: "h-11 min-w-11 px-4 text-base",
  }
</script>

<Toggle.Root
  bind:pressed
  {disabled}
  onPressedChange={onPressedChange}
  class={cn(
    "inline-flex items-center justify-center gap-1.5 rounded-md font-medium transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    "disabled:pointer-events-none disabled:opacity-50",
    variant === "default" && [
      "bg-transparent",
      "data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
      "hover:bg-muted hover:text-muted-foreground",
    ],
    variant === "outline" && [
      "border border-border bg-transparent",
      "data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
      "hover:bg-accent hover:text-accent-foreground",
    ],
    sizeClass[size],
    className
  )}
  {...rest}
>
  {@render children?.()}
</Toggle.Root>
