<script lang="ts">
  import { AlertDialog } from "bits-ui"
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    open?: boolean
    title?: string
    description?: string
    confirmLabel?: string
    cancelLabel?: string
    onConfirm?: () => void
    onCancel?: () => void
    children?: import("svelte").Snippet
    trigger?: import("svelte").Snippet
    [key: string]: unknown
  }

  let {
    open = $bindable(false),
    title = "Are you sure?",
    description = "This action cannot be undone.",
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    onConfirm,
    onCancel,
    children,
    trigger,
    ...rest
  }: Props = $props()
</script>

<AlertDialog.Root bind:open {...rest}>
  {#if trigger}
    <AlertDialog.Trigger>
      {@render trigger()}
    </AlertDialog.Trigger>
  {/if}
  <AlertDialog.Portal>
    <AlertDialog.Overlay
      class="fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
    />
    <AlertDialog.Content
      class={cn(
        "fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-background p-6 shadow-lg",
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
      )}
    >
      <AlertDialog.Title class="text-lg font-semibold text-foreground">
        {title}
      </AlertDialog.Title>
      <AlertDialog.Description class="mt-2 text-sm text-muted-foreground">
        {description}
      </AlertDialog.Description>
      {#if children}
        <div class="mt-4">{@render children()}</div>
      {/if}
      <div class="mt-6 flex justify-end gap-3">
        <AlertDialog.Cancel
          onclick={onCancel}
          class="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {cancelLabel}
        </AlertDialog.Cancel>
        <AlertDialog.Action
          onclick={onConfirm}
          class="inline-flex h-9 items-center justify-center rounded-md bg-destructive px-4 text-sm font-medium text-destructive-foreground transition-colors hover:bg-destructive/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {confirmLabel}
        </AlertDialog.Action>
      </div>
    </AlertDialog.Content>
  </AlertDialog.Portal>
</AlertDialog.Root>
