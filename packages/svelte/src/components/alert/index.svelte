<script lang="ts">
  import { cn, alertVariants } from "@polyui/core"
  const { root } = alertVariants()
  let { variant = "default", class: className, children, ...rest } = $props()
</script>

<div role="alert" class={cn(root({ variant }), className)} {...rest}>{@render children?.()}</div>
