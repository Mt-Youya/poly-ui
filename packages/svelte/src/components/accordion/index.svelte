<script lang="ts">
  import { Accordion } from "bits-ui"
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    type?: "single" | "multiple"
    value?: string | string[]
    class?: string
    children?: import("svelte").Snippet
    [key: string]: unknown
  }

  let {
    type = "single",
    value = $bindable(),
    class: className,
    children,
    ...rest
  }: Props = $props()
</script>

<Accordion.Root
  {type}
  bind:value
  class={cn("flex w-full flex-col", className)}
  {...rest}
>
  {@render children?.()}
</Accordion.Root>
