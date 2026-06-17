<script lang="ts">
  import { cn, skeletonVariants } from "@polyui/core"
  let { class: className } = $props()
</script>
<div class={cn(skeletonVariants(), className)} />
