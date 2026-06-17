<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    class?: string
    children?: import("svelte").Snippet
    [key: string]: unknown
  }

  let { class: className, children, ...rest }: Props = $props()

  let scrollEl = $state<HTMLDivElement | null>(null)

  function scrollPrev() {
    if (!scrollEl) return
    scrollEl.scrollBy({ left: -scrollEl.clientWidth, behavior: "smooth" })
  }

  function scrollNext() {
    if (!scrollEl) return
    scrollEl.scrollBy({ left: scrollEl.clientWidth, behavior: "smooth" })
  }
</script>

<div class={cn("relative w-full", className)} {...rest}>
  <!-- Prev button -->
  <button
    type="button"
    onclick={scrollPrev}
    aria-label="Previous slide"
    class="absolute left-2 top-1/2 z-10 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background shadow-sm transition-colors hover:bg-accent"
  >
    ‹
  </button>

  <!-- Scroll container -->
  <div
    bind:this={scrollEl}
    class="flex snap-x snap-mandatory overflow-x-auto scroll-smooth scrollbar-none gap-4 px-10"
    style="scroll-snap-type: x mandatory; -ms-overflow-style: none; scrollbar-width: none;"
  >
    {@render children?.()}
  </div>

  <!-- Next button -->
  <button
    type="button"
    onclick={scrollNext}
    aria-label="Next slide"
    class="absolute right-2 top-1/2 z-10 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background shadow-sm transition-colors hover:bg-accent"
  >
    ›
  </button>
</div>
