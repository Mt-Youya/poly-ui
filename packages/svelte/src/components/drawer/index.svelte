<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    open?: boolean
    title?: string
    description?: string
    class?: string
    children?: import("svelte").Snippet
    footer?: import("svelte").Snippet
    onClose?: () => void
    [key: string]: unknown
  }

  let {
    open = $bindable(false),
    title,
    description,
    class: className,
    children,
    footer,
    onClose,
    ...rest
  }: Props = $props()

  function close() {
    open = false
    onClose?.()
  }

  function handleBackdropClick() {
    close()
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === "Escape") close()
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
  <!-- Backdrop -->
  <div
    role="presentation"
    class="fixed inset-0 z-50 bg-black/50"
    onclick={handleBackdropClick}
    aria-hidden="true"
  ></div>

  <!-- Drawer panel -->
  <div
    role="dialog"
    aria-modal="true"
    aria-label={title}
    class={cn(
      "fixed bottom-0 left-0 right-0 z-50 flex max-h-[85vh] flex-col rounded-t-2xl border-t border-border bg-background shadow-lg",
      "animate-in slide-in-from-bottom duration-300",
      className
    )}
    {...rest}
  >
    <!-- Handle -->
    <div class="mx-auto mt-3 h-1.5 w-12 rounded-full bg-muted"></div>

    <!-- Header -->
    {#if title || description}
      <div class="px-6 pt-4 pb-2">
        {#if title}
          <h2 class="text-lg font-semibold text-foreground">{title}</h2>
        {/if}
        {#if description}
          <p class="mt-1 text-sm text-muted-foreground">{description}</p>
        {/if}
      </div>
    {/if}

    <!-- Content -->
    <div class="flex-1 overflow-y-auto px-6 py-4">
      {@render children?.()}
    </div>

    <!-- Footer -->
    {#if footer}
      <div class="border-t border-border px-6 py-4">
        {@render footer()}
      </div>
    {/if}
  </div>
{/if}
