import { Show, splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface ItemProps {
  class?: string
  children?: JSX.Element
  startContent?: JSX.Element
  endContent?: JSX.Element
  description?: string
  disabled?: boolean
  selected?: boolean
  onClick?: JSX.EventHandlerUnion<HTMLDivElement, MouseEvent>
  as?: "div" | "li" | "button"
}

export function Item(props: ItemProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "children",
    "startContent",
    "endContent",
    "description",
    "disabled",
    "selected",
    "onClick",
    "as",
  ])

  return (
    <div
      role={local.as === "button" ? "button" : undefined}
      tabIndex={local.as === "button" && !local.disabled ? 0 : undefined}
      aria-disabled={local.disabled}
      aria-selected={local.selected}
      onClick={local.onClick}
      class={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
        !local.disabled && "hover:bg-accent hover:text-accent-foreground",
        local.as === "button" && "cursor-pointer",
        local.selected && "bg-accent text-accent-foreground",
        local.disabled && "opacity-50 cursor-not-allowed pointer-events-none",
        local.class
      )}
      {...rest}
    >
      <Show when={local.startContent}>
        <span class="shrink-0">{local.startContent}</span>
      </Show>
      <div class="flex-1 min-w-0">
        <div class="truncate">{local.children}</div>
        <Show when={local.description}>
          <div class="text-xs text-muted-foreground truncate">{local.description}</div>
        </Show>
      </div>
      <Show when={local.endContent}>
        <span class="shrink-0">{local.endContent}</span>
      </Show>
    </div>
  )
}
