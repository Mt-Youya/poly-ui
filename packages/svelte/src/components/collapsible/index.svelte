<script lang="ts">
  import { Collapsible } from "bits-ui"
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    open?: boolean
    class?: string
    children?: import("svelte").Snippet
    [key: string]: unknown
  }

  let { open = $bindable(false), class: className, children, ...rest }: Props = $props()
</script>

<Collapsible.Root bind:open class={cn("w-full", className)} {...rest}>
  {@render children?.()}
</Collapsible.Root>
