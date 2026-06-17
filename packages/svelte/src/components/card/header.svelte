<script lang="ts">
  import { cn, cardVariants } from "@polyui/core"
  const { header } = cardVariants()
  let { class: className, children, ...rest } = $props()
</script>

<div class={cn(header(), className)} {...rest}>{@render children?.()}</div>
