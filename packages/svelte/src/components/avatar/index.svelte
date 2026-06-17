<script lang="ts">
  import { cn, avatarVariants } from "@polyui/core"
  const { root } = avatarVariants()
  let { class: className, children, ...rest } = $props()
</script>

<span class={cn(root(), className)} {...rest}>{@render children?.()}</span>
