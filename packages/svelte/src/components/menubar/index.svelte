<script lang="ts">
  import { Menubar } from "bits-ui"
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    class?: string
    children?: import("svelte").Snippet
    [key: string]: unknown
  }

  let { class: className, children, ...rest }: Props = $props()
</script>

<Menubar.Root
  class={cn(
    "flex h-9 items-center gap-1 rounded-md border border-border bg-background p-1 shadow-sm",
    className
  )}
  {...rest}
>
  {@render children?.()}
</Menubar.Root>
