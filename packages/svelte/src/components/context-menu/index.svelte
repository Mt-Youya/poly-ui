<script lang="ts">
  import { ContextMenu } from "bits-ui"
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    class?: string
    children?: import("svelte").Snippet
    content?: import("svelte").Snippet
    [key: string]: unknown
  }

  let { class: className, children, content, ...rest }: Props = $props()
</script>

<ContextMenu.Root {...rest}>
  <ContextMenu.Trigger class={cn("block", className)}>
    {@render children?.()}
  </ContextMenu.Trigger>
  <ContextMenu.Portal>
    <ContextMenu.Content
      class="z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-1 shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
    >
      {@render content?.()}
    </ContextMenu.Content>
  </ContextMenu.Portal>
</ContextMenu.Root>
