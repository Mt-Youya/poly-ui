<script lang="ts">
  import { cn, cardVariants } from "@polyui/core"
  const { content } = cardVariants()
  let { class: className, children, ...rest } = $props()
</script>

<div class={cn(content(), className)} {...rest}>{@render children?.()}</div>
