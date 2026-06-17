<script lang="ts">
  import { cn, buttonVariants } from "@polyui/core"
  import type { HTMLButtonAttributes } from "svelte/elements"

  interface Props extends HTMLButtonAttributes {
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
    size?: "default" | "sm" | "lg" | "icon"
  }
  let { variant = "default", size = "default", class: className, children, ...rest }: Props = $props()
</script>
<button class={cn(buttonVariants({ variant, size }), className)} {...rest}>
  {@render children?.()}
</button>
