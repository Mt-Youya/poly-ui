<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    dir?: "ltr" | "rtl"
    class?: string
    children?: import("svelte").Snippet
    [key: string]: unknown
  }

  let { dir = "ltr", class: className, children, ...rest }: Props = $props()
</script>

<div {dir} class={cn("", className)} {...rest}>
  {@render children?.()}
</div>
