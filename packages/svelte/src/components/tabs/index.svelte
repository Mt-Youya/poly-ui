<script lang="ts">
  import { Tabs } from "bits-ui"
  import { cn, tabsVariants } from "@polyui/core"
  let { value = $bindable(), class: className, children, ...rest } = $props()
</script>
<Tabs.Root bind:value class={className} {...rest}>{@render children?.()}</Tabs.Root>
