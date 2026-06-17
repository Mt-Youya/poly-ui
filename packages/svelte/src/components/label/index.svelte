<script lang="ts">
  import { cn, labelVariants } from "@polyui/core"
  let { for: forAttr, class: className, children, ...rest } = $props()
</script>
<label for={forAttr} class={cn(labelVariants(), className)} {...rest}>{@render children?.()}</label>
