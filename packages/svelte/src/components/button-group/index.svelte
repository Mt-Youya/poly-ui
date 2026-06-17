<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    orientation?: "horizontal" | "vertical"
    class?: string
    children?: import("svelte").Snippet
    [key: string]: unknown
  }

  let {
    orientation = "horizontal",
    class: className,
    children,
    ...rest
  }: Props = $props()
</script>

<div
  role="group"
  class={cn(
    "inline-flex",
    orientation === "horizontal"
      ? "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>*:not(:first-child)]:border-l-0"
      : "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none [&>*:not(:first-child)]:border-t-0",
    className
  )}
  {...rest}
>
  {@render children?.()}
</div>
