<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    ratio?: number
    class?: string
    children?: import("svelte").Snippet
    [key: string]: unknown
  }

  let { ratio = 16 / 9, class: className, children, ...rest }: Props = $props()
</script>

<div
  style="position: relative; width: 100%; padding-bottom: {(1 / ratio) * 100}%;"
  class={cn("overflow-hidden", className)}
  {...rest}
>
  <div class="absolute inset-0">
    {@render children?.()}
  </div>
</div>
