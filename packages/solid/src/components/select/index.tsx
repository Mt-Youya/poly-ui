import { Select } from "@kobalte/core"
import { splitProps } from "solid-js"
import type { ComponentProps, JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export function SelectRoot<T>(props: ComponentProps<typeof Select.Root<T>> & { class?: string }) {
  const [local, rest] = splitProps(props, ["class"])
  return <Select.Root class={cn("relative", local.class)} {...rest} />
}

export interface SelectTriggerProps {
  class?: string
  children?: JSX.Element
}

export function SelectTrigger(props: SelectTriggerProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Select.Trigger
      class={cn(
        "flex h-9 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
        local.class
      )}
      {...rest}
    >
      {local.children}
      <Select.Icon class="opacity-50 shrink-0">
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
          class="h-4 w-4"
        >
          <path d="m7 15 5 5 5-5" />
          <path d="m7 9 5-5 5 5" />
        </svg>
      </Select.Icon>
    </Select.Trigger>
  )
}

export interface SelectValueProps {
  class?: string
}

// Kobalte's Select.Value does not accept a `placeholder` prop directly.
// Placeholder text should be provided via Select.Root's `placeholder` prop instead.
export function SelectValue(props: ComponentProps<typeof Select.Value>) {
  const [local, rest] = splitProps(props, ["class"])
  return <Select.Value class={cn("block truncate", local.class)} {...rest} />
}

export interface SelectContentProps {
  class?: string
  children?: JSX.Element
}

export function SelectContent(props: SelectContentProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Select.Portal>
      <Select.Content
        class={cn(
          "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-md data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[expanded]:fade-in-0 data-[closed]:zoom-out-95 data-[expanded]:zoom-in-95",
          local.class
        )}
        {...rest}
      >
        <Select.Listbox class="p-1" />
      </Select.Content>
    </Select.Portal>
  )
}

// Select.Item requires the internal `item` object from Kobalte's list state.
// Use ComponentProps to get the full Kobalte prop contract including the required `item` field.
export function SelectItem(props: ComponentProps<typeof Select.Item> & { children?: JSX.Element }) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Select.Item
      class={cn(
        "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        local.class
      )}
      {...rest}
    >
      <span class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <Select.ItemIndicator>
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
            class="h-4 w-4"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </Select.ItemIndicator>
      </span>
      <Select.ItemLabel>{local.children}</Select.ItemLabel>
    </Select.Item>
  )
}

export interface SelectSeparatorProps {
  class?: string
}

export function SelectSeparator(props: SelectSeparatorProps) {
  return <div class={cn("-mx-1 my-1 h-px bg-border", props.class)} />
}
