<script lang="ts">
  import { HoverCard } from "bits-ui"
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    open?: boolean
    openDelay?: number
    closeDelay?: number
    class?: string
    children?: import("svelte").Snippet
    content?: import("svelte").Snippet
    [key: string]: unknown
  }

  let {
    open = $bindable(false),
    openDelay = 300,
    closeDelay = 100,
    class: className,
    children,
    content,
    ...rest
  }: Props = $props()
</script>

<HoverCard.Root bind:open {openDelay} {closeDelay} {...rest}>
  <HoverCard.Trigger class={cn("inline-flex", className)}>
    {@render children?.()}
  </HoverCard.Trigger>
  <HoverCard.Portal>
    <HoverCard.Content
      class="z-50 w-64 rounded-xl border border-border bg-popover p-4 shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
      sideOffset={4}
    >
      {@render content?.()}
    </HoverCard.Content>
  </HoverCard.Portal>
</HoverCard.Root>
