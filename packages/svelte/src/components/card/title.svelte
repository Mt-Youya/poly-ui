<script lang="ts">
  import { cn, cardVariants } from "@polyui/core"
  const { title } = cardVariants()
  let { class: className, children, ...rest } = $props()
</script>

<div class={cn(title(), className)} {...rest}>{@render children?.()}</div>
