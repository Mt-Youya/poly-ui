<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    direction?: "horizontal" | "vertical"
    initialSize?: number
    minSize?: number
    maxSize?: number
    class?: string
    first?: import("svelte").Snippet
    second?: import("svelte").Snippet
    [key: string]: unknown
  }

  let {
    direction = "horizontal",
    initialSize = 50,
    minSize = 10,
    maxSize = 90,
    class: className,
    first,
    second,
    ...rest
  }: Props = $props()

  let size = $state(initialSize)
  let dragging = $state(false)
  let containerEl = $state<HTMLDivElement | null>(null)

  function startDrag(e: PointerEvent) {
    dragging = true
    e.currentTarget && (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }

  function onPointerMove(e: PointerEvent) {
    if (!dragging || !containerEl) return
    const rect = containerEl.getBoundingClientRect()
    if (direction === "horizontal") {
      const newSize = ((e.clientX - rect.left) / rect.width) * 100
      size = Math.min(maxSize, Math.max(minSize, newSize))
    } else {
      const newSize = ((e.clientY - rect.top) / rect.height) * 100
      size = Math.min(maxSize, Math.max(minSize, newSize))
    }
  }

  function stopDrag() {
    dragging = false
  }
</script>

<div
  bind:this={containerEl}
  class={cn(
    "flex overflow-hidden",
    direction === "horizontal" ? "flex-row" : "flex-col",
    className
  )}
  onpointermove={onPointerMove}
  onpointerup={stopDrag}
  {...rest}
>
  <!-- First pane -->
  <div
    style={direction === "horizontal"
      ? `width: ${size}%; min-width: 0;`
      : `height: ${size}%; min-height: 0;`}
    class="overflow-auto"
  >
    {@render first?.()}
  </div>

  <!-- Divider handle -->
  <div
    role="separator"
    aria-orientation={direction === "horizontal" ? "vertical" : "horizontal"}
    class={cn(
      "shrink-0 bg-border transition-colors hover:bg-primary/50",
      direction === "horizontal"
        ? "w-1 cursor-col-resize"
        : "h-1 cursor-row-resize",
      dragging && "bg-primary/50"
    )}
    onpointerdown={startDrag}
  ></div>

  <!-- Second pane -->
  <div class="flex-1 overflow-auto min-w-0 min-h-0">
    {@render second?.()}
  </div>
</div>
