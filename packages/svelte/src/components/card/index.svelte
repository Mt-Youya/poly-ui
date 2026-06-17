<script lang="ts">
  import { cn, cardVariants } from "@polyui/core"
  const { root } = cardVariants()
  let { class: className, children, ...rest } = $props()
</script>
<div class={cn(root(), className)} {...rest}>{@render children?.()}</div>
