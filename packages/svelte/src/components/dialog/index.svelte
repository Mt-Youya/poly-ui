<script lang="ts">
  import { Dialog as BitsDialog } from "bits-ui"
  import { cn } from "@polyui/core"
  let { open = $bindable(false), children, ...rest } = $props()
</script>
<BitsDialog.Root bind:open {...rest}>{@render children?.()}</BitsDialog.Root>
