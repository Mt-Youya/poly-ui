<script lang="ts">
  import { cn, inputVariants } from "@polyui/core"
  import type { HTMLInputAttributes } from "svelte/elements"
  interface Props extends HTMLInputAttributes { class?: string }
  let { class: className, value = $bindable(), ...rest }: Props = $props()
</script>
<input bind:value class={cn(inputVariants(), className)} {...rest} />
