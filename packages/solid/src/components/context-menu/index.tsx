import { ContextMenu } from "@kobalte/core"
import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export const ContextMenuRoot = ContextMenu.Root
export const ContextMenuTrigger = ContextMenu.Trigger
export const ContextMenuGroup = ContextMenu.Group
export const ContextMenuSub = ContextMenu.Sub
export const ContextMenuRadioGroup = ContextMenu.RadioGroup

export interface ContextMenuContentProps {
  class?: string
  children?: JSX.Element
}

export function ContextMenuContent(props: ContextMenuContentProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <ContextMenu.Portal>
      <ContextMenu.Content
        class={cn(
          "z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[expanded]:fade-in-0 data-[closed]:zoom-out-95 data-[expanded]:zoom-in-95",
          local.class
        )}
        {...rest}
      >
        {local.children}
      </ContextMenu.Content>
    </ContextMenu.Portal>
  )
}

export interface ContextMenuItemProps {
  class?: string
  inset?: boolean
  children?: JSX.Element
  disabled?: boolean
  onSelect?: () => void
}

export function ContextMenuItem(props: ContextMenuItemProps) {
  const [local, rest] = splitProps(props, ["class", "inset", "children"])
  return (
    <ContextMenu.Item
      class={cn(
        "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        local.inset && "pl-8",
        local.class
      )}
      {...rest}
    >
      {local.children}
    </ContextMenu.Item>
  )
}

export interface ContextMenuCheckboxItemProps {
  class?: string
  children?: JSX.Element
  checked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
}

export function ContextMenuCheckboxItem(props: ContextMenuCheckboxItemProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <ContextMenu.CheckboxItem
      class={cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        local.class
      )}
      {...rest}
    >
      <span class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <ContextMenu.ItemIndicator>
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
        </ContextMenu.ItemIndicator>
      </span>
      {local.children}
    </ContextMenu.CheckboxItem>
  )
}

export interface ContextMenuRadioItemProps {
  class?: string
  children?: JSX.Element
  value: string
  disabled?: boolean
}

export function ContextMenuRadioItem(props: ContextMenuRadioItemProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <ContextMenu.RadioItem
      class={cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        local.class
      )}
      {...rest}
    >
      <span class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <ContextMenu.ItemIndicator>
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
            <circle cx="12" cy="12" r="4" fill="currentColor" />
          </svg>
        </ContextMenu.ItemIndicator>
      </span>
      {local.children}
    </ContextMenu.RadioItem>
  )
}

export interface ContextMenuLabelProps {
  class?: string
  inset?: boolean
  children?: JSX.Element
}

export function ContextMenuLabel(props: ContextMenuLabelProps) {
  const [local, rest] = splitProps(props, ["class", "inset", "children"])
  return (
    <ContextMenu.GroupLabel
      class={cn("px-2 py-1.5 text-xs font-semibold text-muted-foreground", local.inset && "pl-8", local.class)}
      {...rest}
    >
      {local.children}
    </ContextMenu.GroupLabel>
  )
}

export interface ContextMenuSeparatorProps {
  class?: string
}

export function ContextMenuSeparator(props: ContextMenuSeparatorProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <ContextMenu.Separator class={cn("-mx-1 my-1 h-px bg-border", local.class)} {...rest} />
}

export interface ContextMenuSubTriggerProps {
  class?: string
  inset?: boolean
  children?: JSX.Element
}

export function ContextMenuSubTrigger(props: ContextMenuSubTriggerProps) {
  const [local, rest] = splitProps(props, ["class", "inset", "children"])
  return (
    <ContextMenu.SubTrigger
      class={cn(
        "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[expanded]:bg-accent data-[expanded]:text-accent-foreground",
        local.inset && "pl-8",
        local.class
      )}
      {...rest}
    >
      {local.children}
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
        class="ml-auto h-4 w-4"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </ContextMenu.SubTrigger>
  )
}

export interface ContextMenuSubContentProps {
  class?: string
  children?: JSX.Element
}

export function ContextMenuSubContent(props: ContextMenuSubContentProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <ContextMenu.Portal>
      <ContextMenu.SubContent
        class={cn(
          "z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[expanded]:fade-in-0 data-[closed]:zoom-out-95 data-[expanded]:zoom-in-95",
          local.class
        )}
        {...rest}
      >
        {local.children}
      </ContextMenu.SubContent>
    </ContextMenu.Portal>
  )
}
