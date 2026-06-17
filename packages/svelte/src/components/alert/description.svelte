<script lang="ts">
  import { cn, alertVariants } from "@polyui/core"
  const { description } = alertVariants()
  let { class: className, children, ...rest } = $props()
</script>

<div class={cn(description(), className)} {...rest}>{@render children?.()}</div>
