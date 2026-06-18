import { Combobox } from "@kobalte/core"
import { splitProps } from "solid-js"
import type { ComponentProps, JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export function ComboboxRoot<T>(props: ComponentProps<typeof Combobox.Root<T>> & { class?: string }) {
  const [local, rest] = splitProps(props, ["class"])
  return <Combobox.Root class={cn("relative", local.class)} {...rest} />
}

export interface ComboboxInputProps {
  class?: string
  placeholder?: string
}

export function ComboboxInput(props: ComboboxInputProps) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <Combobox.Input
      class={cn(
        "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        local.class
      )}
      {...rest}
    />
  )
}

export interface ComboboxTriggerProps {
  class?: string
  children?: JSX.Element
}

export function ComboboxTrigger(props: ComboboxTriggerProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Combobox.Trigger
      class={cn("absolute right-0 top-0 h-9 px-3 flex items-center justify-center text-muted-foreground", local.class)}
      {...rest}
    >
      {local.children ?? (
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
          class="h-4 w-4 opacity-50"
        >
          <path d="m7 15 5 5 5-5" />
          <path d="m7 9 5-5 5 5" />
        </svg>
      )}
    </Combobox.Trigger>
  )
}

export interface ComboboxContentProps {
  class?: string
  children?: JSX.Element
}

export function ComboboxContent(props: ComboboxContentProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Combobox.Portal>
      <Combobox.Content
        class={cn(
          "relative z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-md data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[expanded]:fade-in-0 data-[closed]:zoom-out-95 data-[expanded]:zoom-in-95",
          local.class
        )}
        {...rest}
      >
        <Combobox.Listbox class="p-1 max-h-60 overflow-y-auto" />
      </Combobox.Content>
    </Combobox.Portal>
  )
}

// Combobox.Item requires the internal `item` object from Kobalte's list state.
// Use ComponentProps to get the full Kobalte prop contract including the required `item` field.
export function ComboboxItem(props: ComponentProps<typeof Combobox.Item> & { children?: JSX.Element }) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Combobox.Item
      class={cn(
        "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:opacity-50",
        local.class
      )}
      {...rest}
    >
      <Combobox.ItemIndicator class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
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
      </Combobox.ItemIndicator>
      <Combobox.ItemLabel class="pl-6">{local.children}</Combobox.ItemLabel>
    </Combobox.Item>
  )
}
