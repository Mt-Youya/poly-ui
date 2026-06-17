<script lang="ts">
  import { cn, separatorVariants } from "@polyui/core"
  let { orientation = "horizontal", decorative = true, class: className } = $props()
</script>
<div role={decorative ? "none" : "separator"} class={cn(separatorVariants({ orientation }), className)} />
