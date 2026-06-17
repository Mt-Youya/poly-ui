<script lang="ts">
  import { Popover } from "bits-ui"
  import { cn, popoverVariants } from "@polyui/core"

  const { content } = popoverVariants()
  let { class: className, children, content: popoverContent, ...rest } = $props()
</script>

<Popover.Root {...rest}>
  {@render children?.()}
  <Popover.Portal>
    <Popover.Content class={cn(content(), className)}>
      {@render popoverContent?.()}
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>
