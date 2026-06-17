<script lang="ts">
  import { cn, cardVariants } from "@polyui/core"
  const { description } = cardVariants()
  let { class: className, children, ...rest } = $props()
</script>

<div class={cn(description(), className)} {...rest}>{@render children?.()}</div>
