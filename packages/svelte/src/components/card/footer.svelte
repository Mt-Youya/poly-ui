<script lang="ts">
  import { cn, cardVariants } from "@polyui/core"
  const { footer } = cardVariants()
  let { class: className, children, ...rest } = $props()
</script>

<div class={cn(footer(), className)} {...rest}>{@render children?.()}</div>
