import { DropdownMenu } from "@kobalte/core"
import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export const DropdownMenuRoot = DropdownMenu.Root
export const DropdownMenuTrigger = DropdownMenu.Trigger
export const DropdownMenuGroup = DropdownMenu.Group
export const DropdownMenuSub = DropdownMenu.Sub
export const DropdownMenuRadioGroup = DropdownMenu.RadioGroup

export interface DropdownMenuContentProps {
  class?: string
  children?: JSX.Element
  align?: "start" | "center" | "end"
  sideOffset?: number
}

export function DropdownMenuContent(props: DropdownMenuContentProps) {
  const [local, rest] = splitProps(props, ["class", "children", "align", "sideOffset"])
  return (
    <DropdownMenu.Portal>
      <DropdownMenu.Content
        class={cn(
          "z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[expanded]:fade-in-0 data-[closed]:zoom-out-95 data-[expanded]:zoom-in-95",
          local.class
        )}
        {...rest}
      >
        {local.children}
      </DropdownMenu.Content>
    </DropdownMenu.Portal>
  )
}

export interface DropdownMenuItemProps {
  class?: string
  inset?: boolean
  children?: JSX.Element
  disabled?: boolean
  onSelect?: () => void
}

export function DropdownMenuItem(props: DropdownMenuItemProps) {
  const [local, rest] = splitProps(props, ["class", "inset", "children"])
  return (
    <DropdownMenu.Item
      class={cn(
        "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        local.inset && "pl-8",
        local.class
      )}
      {...rest}
    >
      {local.children}
    </DropdownMenu.Item>
  )
}

export interface DropdownMenuCheckboxItemProps {
  class?: string
  children?: JSX.Element
  checked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
}

export function DropdownMenuCheckboxItem(props: DropdownMenuCheckboxItemProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <DropdownMenu.CheckboxItem
      class={cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        local.class
      )}
      {...rest}
    >
      <span class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <DropdownMenu.ItemIndicator>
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
        </DropdownMenu.ItemIndicator>
      </span>
      {local.children}
    </DropdownMenu.CheckboxItem>
  )
}

export interface DropdownMenuRadioItemProps {
  class?: string
  children?: JSX.Element
  value: string
  disabled?: boolean
}

export function DropdownMenuRadioItem(props: DropdownMenuRadioItemProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <DropdownMenu.RadioItem
      class={cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        local.class
      )}
      {...rest}
    >
      <span class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <DropdownMenu.ItemIndicator>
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
        </DropdownMenu.ItemIndicator>
      </span>
      {local.children}
    </DropdownMenu.RadioItem>
  )
}

export interface DropdownMenuLabelProps {
  class?: string
  inset?: boolean
  children?: JSX.Element
}

export function DropdownMenuLabel(props: DropdownMenuLabelProps) {
  const [local, rest] = splitProps(props, ["class", "inset", "children"])
  return (
    <DropdownMenu.GroupLabel
      class={cn("px-2 py-1.5 text-xs font-semibold text-muted-foreground", local.inset && "pl-8", local.class)}
      {...rest}
    >
      {local.children}
    </DropdownMenu.GroupLabel>
  )
}

export interface DropdownMenuSeparatorProps {
  class?: string
}

export function DropdownMenuSeparator(props: DropdownMenuSeparatorProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <DropdownMenu.Separator class={cn("-mx-1 my-1 h-px bg-border", local.class)} {...rest} />
}

export interface DropdownMenuShortcutProps {
  class?: string
  children?: JSX.Element
}

export function DropdownMenuShortcut(props: DropdownMenuShortcutProps) {
  return <span class={cn("ml-auto text-xs tracking-widest opacity-60", props.class)}>{props.children}</span>
}

export interface DropdownMenuSubTriggerProps {
  class?: string
  inset?: boolean
  children?: JSX.Element
}

export function DropdownMenuSubTrigger(props: DropdownMenuSubTriggerProps) {
  const [local, rest] = splitProps(props, ["class", "inset", "children"])
  return (
    <DropdownMenu.SubTrigger
      class={cn(
        "flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[expanded]:bg-accent",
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
    </DropdownMenu.SubTrigger>
  )
}

export interface DropdownMenuSubContentProps {
  class?: string
  children?: JSX.Element
}

export function DropdownMenuSubContent(props: DropdownMenuSubContentProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <DropdownMenu.Portal>
      <DropdownMenu.SubContent
        class={cn(
          "z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[expanded]:fade-in-0 data-[closed]:zoom-out-95 data-[expanded]:zoom-in-95",
          local.class
        )}
        {...rest}
      >
        {local.children}
      </DropdownMenu.SubContent>
    </DropdownMenu.Portal>
  )
}
