<script lang="ts">
  import { cn, badgeVariants } from "@polyui/core"
  let { variant = "default", class: className, children, ...rest } = $props()
</script>
<div class={cn(badgeVariants({ variant }), className)} {...rest}>{@render children?.()}</div>
