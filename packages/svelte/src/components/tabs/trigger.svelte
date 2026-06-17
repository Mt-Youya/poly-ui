<script lang="ts">
  import { Tabs } from "bits-ui"
  import { cn, tabsVariants } from "@polyui/core"
  const { trigger } = tabsVariants()
  let { value, class: className, children, ...rest } = $props()
</script>
<Tabs.Trigger {value} class={cn(trigger(), className)} {...rest}>{@render children?.()}</Tabs.Trigger>
