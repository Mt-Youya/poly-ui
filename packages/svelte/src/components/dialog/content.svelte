<script lang="ts">
  import { Dialog } from "bits-ui"
  import { cn } from "@polyui/core"
  import X from "lucide-svelte/icons/x"
  let { class: className, children, ...rest } = $props()
</script>
<Dialog.Portal>
  <Dialog.Overlay class="fixed inset-0 z-50 bg-black/80" />
  <Dialog.Content class={cn("fixed left-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 border bg-background p-6 shadow-lg sm:rounded-lg", className)} {...rest}>
    {@render children?.()}
    <Dialog.Close class="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 focus:ring-2 focus:ring-ring">
      <X class="h-4 w-4" />
      <span class="sr-only">Close</span>
    </Dialog.Close>
  </Dialog.Content>
</Dialog.Portal>
