import { For, Show } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface PaginationProps {
  class?: string
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  siblingCount?: number
  showFirstLast?: boolean
}

function buildPages(page: number, total: number, siblings: number): (number | "...")[] {
  if (total <= 5 + siblings * 2) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }
  const left = Math.max(page - siblings, 1)
  const right = Math.min(page + siblings, total)
  const showLeft = left > 2
  const showRight = right < total - 1

  if (!showLeft && showRight) {
    return [...Array.from({ length: 3 + siblings * 2 }, (_, i) => i + 1), "...", total]
  }
  if (showLeft && !showRight) {
    const start = total - (2 + siblings * 2)
    return [1, "...", ...Array.from({ length: total - start + 1 }, (_, i) => start + i)]
  }
  return [1, "...", ...Array.from({ length: right - left + 1 }, (_, i) => left + i), "...", total]
}

interface PageButtonProps {
  class?: string
  children?: JSX.Element
  onClick?: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>
  disabled?: boolean
  "aria-label"?: string
  "aria-current"?: "page" | undefined
}

function PageButton(props: PageButtonProps) {
  return (
    <button
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props["aria-label"]}
      aria-current={props["aria-current"]}
      class={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-md border border-input bg-background text-sm shadow-sm hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50",
        props.class
      )}
    >
      {props.children}
    </button>
  )
}

export function Pagination(props: PaginationProps) {
  const pages = () => buildPages(props.page, props.totalPages, props.siblingCount ?? 1)

  return (
    <nav aria-label="Pagination" class={cn("flex items-center gap-1", props.class)}>
      <Show when={props.showFirstLast}>
        <PageButton onClick={() => props.onPageChange(1)} disabled={props.page === 1} aria-label="First page">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="m11 17-5-5 5-5" />
            <path d="m18 17-5-5 5-5" />
          </svg>
        </PageButton>
      </Show>
      <PageButton
        onClick={() => props.onPageChange(props.page - 1)}
        disabled={props.page === 1}
        aria-label="Previous page"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </PageButton>
      <For each={pages()}>
        {(p) => (
          <Show
            when={p !== "..."}
            fallback={<span class="flex h-9 w-9 items-center justify-center text-sm text-muted-foreground">…</span>}
          >
            <PageButton
              onClick={() => props.onPageChange(p as number)}
              aria-current={props.page === p ? "page" : undefined}
              class={cn(
                props.page === p &&
                  "bg-primary text-primary-foreground border-primary hover:bg-primary/90 hover:text-primary-foreground"
              )}
            >
              {p}
            </PageButton>
          </Show>
        )}
      </For>
      <PageButton
        onClick={() => props.onPageChange(props.page + 1)}
        disabled={props.page === props.totalPages}
        aria-label="Next page"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </PageButton>
      <Show when={props.showFirstLast}>
        <PageButton
          onClick={() => props.onPageChange(props.totalPages)}
          disabled={props.page === props.totalPages}
          aria-label="Last page"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="m6 17 5-5-5-5" />
            <path d="m13 17 5-5-5-5" />
          </svg>
        </PageButton>
      </Show>
    </nav>
  )
}
