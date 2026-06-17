<script lang="ts">
  import { Checkbox } from "bits-ui"
  import Check from "lucide-svelte/icons/check"
  import { cn, checkboxVariants } from "@polyui/core"

  let { class: className, children, ...rest } = $props()
</script>

<Checkbox.Root class={cn(checkboxVariants(), className)} {...rest}>
  <Checkbox.Indicator class="flex items-center justify-center text-current">
    <Check class="h-3.5 w-3.5" />
  </Checkbox.Indicator>
  {@render children?.()}
</Checkbox.Root>
