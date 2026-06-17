<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  type Side = "left" | "right" | "top" | "bottom"

  interface Props {
    open?: boolean
    side?: Side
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
    side = "right",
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

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === "Escape") close()
  }

  const panelClass: Record<Side, string> = {
    right: "right-0 top-0 h-full w-80 translate-x-full data-open:translate-x-0 border-l",
    left: "left-0 top-0 h-full w-80 -translate-x-full data-open:translate-x-0 border-r",
    top: "top-0 left-0 w-full h-80 -translate-y-full data-open:translate-y-0 border-b",
    bottom: "bottom-0 left-0 w-full h-80 translate-y-full data-open:translate-y-0 border-t",
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
  <!-- Backdrop -->
  <div
    role="presentation"
    aria-hidden="true"
    class="fixed inset-0 z-50 bg-black/50 animate-in fade-in-0"
    onclick={close}
  ></div>

  <!-- Panel -->
  <div
    role="dialog"
    aria-modal="true"
    aria-label={title}
    class={cn(
      "fixed z-50 flex flex-col border-border bg-background shadow-lg",
      "animate-in duration-300",
      side === "right" && "right-0 top-0 h-full w-80 slide-in-from-right",
      side === "left" && "left-0 top-0 h-full w-80 slide-in-from-left",
      side === "top" && "top-0 left-0 w-full h-80 slide-in-from-top",
      side === "bottom" && "bottom-0 left-0 w-full h-80 slide-in-from-bottom",
      className
    )}
    {...rest}
  >
    <!-- Header -->
    <div class="flex items-start justify-between border-b border-border px-6 py-4">
      <div>
        {#if title}
          <h2 class="text-lg font-semibold text-foreground">{title}</h2>
        {/if}
        {#if description}
          <p class="mt-1 text-sm text-muted-foreground">{description}</p>
        {/if}
      </div>
      <button
        type="button"
        onclick={close}
        aria-label="Close"
        class="ml-4 rounded-sm text-muted-foreground opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
        </svg>
      </button>
    </div>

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
