<script lang="ts">
  import { cn, textareaVariants } from "@polyui/core"
  import type { HTMLTextareaAttributes } from "svelte/elements"

  interface Props extends HTMLTextareaAttributes {
    class?: string
  }
  let { class: className, value = $bindable(), ...rest }: Props = $props()
</script>

<textarea bind:value class={cn(textareaVariants(), className)} {...rest}></textarea>
