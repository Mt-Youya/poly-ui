<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    orientation?: "vertical" | "horizontal" | "both"
    class?: string
    children?: import("svelte").Snippet
    [key: string]: unknown
  }

  let {
    orientation = "vertical",
    class: className,
    children,
    ...rest
  }: Props = $props()
</script>

<div
  class={cn("relative overflow-hidden", className)}
  {...rest}
>
  <div
    class={cn(
      "h-full w-full rounded-[inherit]",
      orientation === "vertical" && "overflow-y-auto overflow-x-hidden",
      orientation === "horizontal" && "overflow-x-auto overflow-y-hidden",
      orientation === "both" && "overflow-auto",
      "[scrollbar-width:thin] [scrollbar-color:hsl(var(--border))_transparent]",
      "[&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar]:h-1.5",
      "[&::-webkit-scrollbar-track]:bg-transparent",
      "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border",
      "[&::-webkit-scrollbar-thumb:hover]:bg-muted-foreground"
    )}
  >
    {@render children?.()}
  </div>
</div>
