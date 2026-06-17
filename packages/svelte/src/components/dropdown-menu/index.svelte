<script lang="ts">
  import { DropdownMenu } from "bits-ui"
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    open?: boolean
    class?: string
    children?: import("svelte").Snippet
    content?: import("svelte").Snippet
    [key: string]: unknown
  }

  let { open = $bindable(false), class: className, children, content, ...rest }: Props = $props()
</script>

<DropdownMenu.Root bind:open {...rest}>
  <DropdownMenu.Trigger class={cn("inline-flex", className)}>
    {@render children?.()}
  </DropdownMenu.Trigger>
  <DropdownMenu.Portal>
    <DropdownMenu.Content
      class="z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-1 shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
      sideOffset={4}
    >
      {@render content?.()}
    </DropdownMenu.Content>
  </DropdownMenu.Portal>
</DropdownMenu.Root>
