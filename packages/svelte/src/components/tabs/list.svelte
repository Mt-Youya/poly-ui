<script lang="ts">
  import { Tabs } from "bits-ui"
  import { cn, tabsVariants } from "@polyui/core"
  const { list } = tabsVariants()
  let { class: className, children, ...rest } = $props()
</script>
<Tabs.List class={cn(list(), className)} {...rest}>{@render children?.()}</Tabs.List>
