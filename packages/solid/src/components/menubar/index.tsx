import { Menubar } from "@kobalte/core"
import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface MenubarRootProps {
  class?: string
  children?: JSX.Element
}

export function MenubarRoot(props: MenubarRootProps) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <Menubar.Root
      class={cn(
        "flex h-9 items-center space-x-1 rounded-md border border-border bg-background p-1 shadow-sm",
        local.class
      )}
      {...rest}
    />
  )
}

export const MenubarMenu = Menubar.Menu
export const MenubarGroup = Menubar.Group
export const MenubarSub = Menubar.Sub
export const MenubarRadioGroup = Menubar.RadioGroup

export interface MenubarTriggerProps {
  class?: string
  children?: JSX.Element
}

export function MenubarTrigger(props: MenubarTriggerProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Menubar.Trigger
      class={cn(
        "flex cursor-default select-none items-center rounded-sm px-3 py-1 text-sm font-medium outline-none focus:bg-accent focus:text-accent-foreground data-[expanded]:bg-accent data-[expanded]:text-accent-foreground",
        local.class
      )}
      {...rest}
    >
      {local.children}
    </Menubar.Trigger>
  )
}

export interface MenubarContentProps {
  class?: string
  children?: JSX.Element
  align?: "start" | "center" | "end"
  alignOffset?: number
  sideOffset?: number
}

export function MenubarContent(props: MenubarContentProps) {
  const [local, rest] = splitProps(props, ["class", "children", "align", "alignOffset", "sideOffset"])
  return (
    <Menubar.Portal>
      <Menubar.Content
        align={local.align ?? "start"}
        alignOffset={local.alignOffset ?? -4}
        sideOffset={local.sideOffset ?? 8}
        class={cn(
          "z-50 min-w-[12rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[expanded]:fade-in-0 data-[closed]:zoom-out-95 data-[expanded]:zoom-in-95",
          local.class
        )}
        {...rest}
      >
        {local.children}
      </Menubar.Content>
    </Menubar.Portal>
  )
}

export interface MenubarItemProps {
  class?: string
  inset?: boolean
  children?: JSX.Element
  disabled?: boolean
  onSelect?: () => void
}

export function MenubarItem(props: MenubarItemProps) {
  const [local, rest] = splitProps(props, ["class", "inset", "children"])
  return (
    <Menubar.Item
      class={cn(
        "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        local.inset && "pl-8",
        local.class
      )}
      {...rest}
    >
      {local.children}
    </Menubar.Item>
  )
}

export interface MenubarCheckboxItemProps {
  class?: string
  children?: JSX.Element
  checked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
}

export function MenubarCheckboxItem(props: MenubarCheckboxItemProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Menubar.CheckboxItem
      class={cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        local.class
      )}
      {...rest}
    >
      <span class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <Menubar.ItemIndicator>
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
        </Menubar.ItemIndicator>
      </span>
      {local.children}
    </Menubar.CheckboxItem>
  )
}

export interface MenubarRadioItemProps {
  class?: string
  children?: JSX.Element
  value: string
  disabled?: boolean
}

export function MenubarRadioItem(props: MenubarRadioItemProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Menubar.RadioItem
      class={cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        local.class
      )}
      {...rest}
    >
      <span class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <Menubar.ItemIndicator>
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
        </Menubar.ItemIndicator>
      </span>
      {local.children}
    </Menubar.RadioItem>
  )
}

export interface MenubarSeparatorProps {
  class?: string
}

export function MenubarSeparator(props: MenubarSeparatorProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <Menubar.Separator class={cn("-mx-1 my-1 h-px bg-border", local.class)} {...rest} />
}

export interface MenubarShortcutProps {
  class?: string
  children?: JSX.Element
}

export function MenubarShortcut(props: MenubarShortcutProps) {
  return <span class={cn("ml-auto text-xs tracking-widest text-muted-foreground", props.class)}>{props.children}</span>
}

export interface MenubarSubTriggerProps {
  class?: string
  inset?: boolean
  children?: JSX.Element
}

export function MenubarSubTrigger(props: MenubarSubTriggerProps) {
  const [local, rest] = splitProps(props, ["class", "inset", "children"])
  return (
    <Menubar.SubTrigger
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
    </Menubar.SubTrigger>
  )
}

export interface MenubarSubContentProps {
  class?: string
  children?: JSX.Element
}

export function MenubarSubContent(props: MenubarSubContentProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Menubar.Portal>
      <Menubar.SubContent
        class={cn(
          "z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[expanded]:fade-in-0 data-[closed]:zoom-out-95 data-[expanded]:zoom-in-95",
          local.class
        )}
        {...rest}
      >
        {local.children}
      </Menubar.SubContent>
    </Menubar.Portal>
  )
}

export interface MenubarLabelProps {
  class?: string
  inset?: boolean
  children?: JSX.Element
}

export function MenubarLabel(props: MenubarLabelProps) {
  const [local, rest] = splitProps(props, ["class", "inset", "children"])
  return (
    <Menubar.GroupLabel class={cn("px-2 py-1.5 text-xs font-semibold", local.inset && "pl-8", local.class)} {...rest}>
      {local.children}
    </Menubar.GroupLabel>
  )
}
