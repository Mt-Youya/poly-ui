import { createSignal, createMemo, For, Show } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface CommandItem {
  id: string
  label: string
  description?: string
  icon?: JSX.Element
  onSelect?: () => void
  group?: string
  keywords?: string[]
}

export interface CommandProps {
  items: CommandItem[]
  class?: string
  placeholder?: string
  onClose?: () => void
  emptyText?: string
}

export function Command(props: CommandProps) {
  const [query, setQuery] = createSignal("")

  const filtered = createMemo(() => {
    const q = query().toLowerCase().trim()
    if (!q) return props.items
    return props.items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.keywords?.some((k) => k.toLowerCase().includes(q))
    )
  })

  const groups = createMemo(() => {
    const map = new Map<string, CommandItem[]>()
    for (const item of filtered()) {
      const g = item.group ?? ""
      if (!map.has(g)) map.set(g, [])
      map.get(g)!.push(item)
    }
    return [...map.entries()]
  })

  return (
    <div
      class={cn(
        "flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground",
        props.class
      )}
    >
      <div class="flex items-center border-b border-border px-3">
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
          class="mr-2 h-4 w-4 shrink-0 opacity-50"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          class="flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
          placeholder={props.placeholder ?? "Search..."}
          value={query()}
          onInput={(e) => setQuery(e.currentTarget.value)}
          autofocus
        />
      </div>
      <div class="max-h-[300px] overflow-y-auto overflow-x-hidden p-1">
        <Show when={filtered().length === 0}>
          <div class="py-6 text-center text-sm text-muted-foreground">{props.emptyText ?? "No results found."}</div>
        </Show>
        <For each={groups()}>
          {([group, items]) => (
            <div>
              <Show when={group !== ""}>
                <div class="px-2 py-1.5 text-xs font-medium text-muted-foreground">{group}</div>
              </Show>
              <For each={items}>
                {(item) => (
                  <button
                    class="relative flex w-full cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground"
                    onClick={() => {
                      item.onSelect?.()
                      props.onClose?.()
                    }}
                  >
                    <Show when={item.icon}>
                      <span class="mr-2 h-4 w-4 flex items-center justify-center">{item.icon}</span>
                    </Show>
                    <span class="flex-1 text-left">{item.label}</span>
                    <Show when={item.description}>
                      <span class="ml-auto text-xs text-muted-foreground">{item.description}</span>
                    </Show>
                  </button>
                )}
              </For>
            </div>
          )}
        </For>
      </div>
    </div>
  )
}

export interface CommandDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children?: JSX.Element
}

export function CommandDialog(props: CommandDialogProps) {
  return (
    <Show when={props.open}>
      <div class="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
        <div class="fixed inset-0 bg-black/50" onClick={() => props.onOpenChange(false)} />
        <div class="relative z-50 w-full max-w-lg rounded-lg border border-border bg-popover shadow-lg">
          {props.children}
        </div>
      </div>
    </Show>
  )
}
