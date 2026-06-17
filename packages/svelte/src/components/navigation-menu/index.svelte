<script lang="ts">
  import { NavigationMenu } from "bits-ui"
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    class?: string
    children?: import("svelte").Snippet
    [key: string]: unknown
  }

  let { class: className, children, ...rest }: Props = $props()
</script>

<NavigationMenu.Root
  class={cn("relative flex items-center", className)}
  {...rest}
>
  <NavigationMenu.List class="flex items-center gap-1">
    {@render children?.()}
  </NavigationMenu.List>
  <NavigationMenu.Viewport
    class="absolute top-full left-0 z-50 mt-1.5 w-full overflow-hidden rounded-xl border border-border bg-popover shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
  />
</NavigationMenu.Root>
