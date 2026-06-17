<script lang="ts">
  import { Switch } from "bits-ui"
  import { cn, switchVariants } from "@polyui/core"

  const { root, thumb } = switchVariants()
  let { class: className, ...rest } = $props()
</script>

<Switch.Root class={cn(root(), className)} {...rest}>
  <Switch.Thumb class={thumb()} />
</Switch.Root>
