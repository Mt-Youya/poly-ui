<script lang="ts">
  import { Tooltip } from "bits-ui"
  import { cn, tooltipVariants } from "@polyui/core"

  const { content } = tooltipVariants()
  let { class: className, children, content: tooltipContent, ...rest } = $props()
</script>

<Tooltip.Provider>
  <Tooltip.Root {...rest}>
    {@render children?.()}
    <Tooltip.Portal>
      <Tooltip.Content class={cn(content(), className)}>
        {@render tooltipContent?.()}
      </Tooltip.Content>
    </Tooltip.Portal>
  </Tooltip.Root>
</Tooltip.Provider>
