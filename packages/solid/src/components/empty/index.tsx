import { Show } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface EmptyProps {
  class?: string
  icon?: JSX.Element
  title?: string
  description?: string
  action?: JSX.Element
  children?: JSX.Element
}

export function Empty(props: EmptyProps) {
  return (
    <div class={cn("flex flex-col items-center justify-center gap-4 py-16 text-center", props.class)}>
      <Show
        when={props.icon}
        fallback={
          <div class="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
          </div>
        }
      >
        <div class="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
          {props.icon}
        </div>
      </Show>
      <div class="space-y-1">
        <Show when={props.title}>
          <h3 class="text-base font-semibold">{props.title}</h3>
        </Show>
        <Show when={props.description}>
          <p class="text-sm text-muted-foreground max-w-sm mx-auto">{props.description}</p>
        </Show>
      </div>
      <Show when={props.action}>
        <div>{props.action}</div>
      </Show>
      <Show when={props.children}>{props.children}</Show>
    </div>
  )
}
