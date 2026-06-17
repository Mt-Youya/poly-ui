<script lang="ts">
  import { cn } from "@polyui/core"
  let { value = 0, class: className } = $props()
</script>
<div class={cn("relative h-2 w-full overflow-hidden rounded-full bg-primary/20", className)}>
  <div class="h-full bg-primary transition-all" style="transform: translateX(-{100 - value}%)" />
</div>
