<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    page?: number
    total: number
    perPage?: number
    siblings?: number
    class?: string
    onPageChange?: (page: number) => void
    [key: string]: unknown
  }

  let {
    page = $bindable(1),
    total,
    perPage = 10,
    siblings = 1,
    class: className,
    onPageChange,
    ...rest
  }: Props = $props()

  const totalPages = $derived(Math.max(1, Math.ceil(total / perPage)))

  const pages = $derived.by(() => {
    const result: (number | "ellipsis")[] = []
    const left = Math.max(2, page - siblings)
    const right = Math.min(totalPages - 1, page + siblings)

    result.push(1)
    if (left > 2) result.push("ellipsis")
    for (let i = left; i <= right; i++) result.push(i)
    if (right < totalPages - 1) result.push("ellipsis")
    if (totalPages > 1) result.push(totalPages)

    return result
  })

  function goTo(p: number) {
    if (p < 1 || p > totalPages || p === page) return
    page = p
    onPageChange?.(p)
  }
</script>

<nav aria-label="Pagination" class={cn("flex items-center gap-1", className)} {...rest}>
  <!-- Prev -->
  <button
    type="button"
    onclick={() => goTo(page - 1)}
    disabled={page <= 1}
    aria-label="Previous page"
    class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-sm transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-50"
  >
    ‹
  </button>

  {#each pages as p}
    {#if p === "ellipsis"}
      <span class="flex h-8 w-8 items-center justify-center text-sm text-muted-foreground">…</span>
    {:else}
      <button
        type="button"
        onclick={() => goTo(p)}
        aria-label="Page {p}"
        aria-current={p === page ? "page" : undefined}
        class={cn(
          "inline-flex h-8 w-8 items-center justify-center rounded-md border text-sm font-medium transition-colors",
          p === page
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-background text-foreground hover:bg-accent"
        )}
      >
        {p}
      </button>
    {/if}
  {/each}

  <!-- Next -->
  <button
    type="button"
    onclick={() => goTo(page + 1)}
    disabled={page >= totalPages}
    aria-label="Next page"
    class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-sm transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-50"
  >
    ›
  </button>
</nav>
