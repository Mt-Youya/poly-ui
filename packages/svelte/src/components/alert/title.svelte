<script lang="ts">
  import { cn, alertVariants } from "@polyui/core"
  const { title } = alertVariants()
  let { class: className, children, ...rest } = $props()
</script>

<h5 class={cn(title(), className)} {...rest}>{@render children?.()}</h5>
