import { For, Show, splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface KbdProps {
  class?: string
  children?: JSX.Element
}

export function Kbd(props: KbdProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <kbd
      class={cn(
        "pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground",
        local.class
      )}
      {...rest}
    >
      {local.children}
    </kbd>
  )
}

export interface KbdSequenceProps {
  keys: string[]
  class?: string
  separator?: string
}

export function KbdSequence(props: KbdSequenceProps) {
  const sep = () => props.separator ?? "+"
  return (
    <span class={cn("inline-flex items-center gap-0.5", props.class)}>
      <For each={props.keys}>
        {(key, i) => (
          <>
            <Kbd>{key}</Kbd>
            <Show when={i() < props.keys.length - 1}>
              <span class="text-xs text-muted-foreground mx-0.5">{sep()}</span>
            </Show>
          </>
        )}
      </For>
    </span>
  )
}
