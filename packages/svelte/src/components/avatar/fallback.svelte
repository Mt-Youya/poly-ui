<script lang="ts">
  import { cn, avatarVariants } from "@polyui/core"
  const { fallback } = avatarVariants()
  let { class: className, children, ...rest } = $props()
</script>

<span class={cn(fallback(), className)} {...rest}>{@render children?.()}</span>
