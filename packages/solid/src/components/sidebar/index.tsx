import { createSignal, Show, splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface SidebarProps {
  class?: string
  children?: JSX.Element
  collapsible?: boolean
  defaultCollapsed?: boolean
  side?: "left" | "right"
}

export function Sidebar(props: SidebarProps) {
  const [collapsed, setCollapsed] = createSignal(props.defaultCollapsed ?? false)

  return (
    <aside
      data-collapsed={collapsed()}
      class={cn(
        "flex flex-col border-border bg-background transition-all duration-300",
        props.side === "right" ? "border-l" : "border-r",
        collapsed() ? "w-14" : "w-60",
        props.class
      )}
    >
      <Show when={props.collapsible}>
        <button
          onClick={() => setCollapsed((c) => !c)}
          class="ml-auto mr-2 mt-2 flex h-7 w-7 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground"
          aria-label={collapsed() ? "Expand sidebar" : "Collapse sidebar"}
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
            class={cn("h-4 w-4 transition-transform", collapsed() && "rotate-180")}
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
      </Show>
      {props.children}
    </aside>
  )
}

export interface SidebarHeaderProps {
  class?: string
  children?: JSX.Element
}

export function SidebarHeader(props: SidebarHeaderProps) {
  return <div class={cn("flex h-14 items-center border-b border-border px-4", props.class)}>{props.children}</div>
}

export interface SidebarContentProps {
  class?: string
  children?: JSX.Element
}

export function SidebarContent(props: SidebarContentProps) {
  return <div class={cn("flex-1 overflow-y-auto py-2", props.class)}>{props.children}</div>
}

export interface SidebarFooterProps {
  class?: string
  children?: JSX.Element
}

export function SidebarFooter(props: SidebarFooterProps) {
  return <div class={cn("border-t border-border p-4", props.class)}>{props.children}</div>
}

export interface SidebarGroupProps {
  class?: string
  children?: JSX.Element
  label?: string
}

export function SidebarGroup(props: SidebarGroupProps) {
  return (
    <div class={cn("px-2 py-2", props.class)}>
      <Show when={props.label}>
        <div class="mb-1 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{props.label}</div>
      </Show>
      {props.children}
    </div>
  )
}

export interface SidebarItemProps {
  class?: string
  children?: JSX.Element
  icon?: JSX.Element
  active?: boolean
  href?: string
  onClick?: JSX.EventHandlerUnion<HTMLAnchorElement | HTMLButtonElement, MouseEvent>
}

export function SidebarItem(props: SidebarItemProps) {
  return (
    <Show
      when={props.href}
      fallback={
        <button
          onClick={props.onClick as JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>}
          class={cn(
            "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
            props.active && "bg-accent text-accent-foreground font-medium",
            props.class
          )}
        >
          <Show when={props.icon}>
            <span class="shrink-0 h-4 w-4">{props.icon}</span>
          </Show>
          <span class="truncate">{props.children}</span>
        </button>
      }
    >
      <a
        href={props.href}
        class={cn(
          "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
          props.active && "bg-accent text-accent-foreground font-medium",
          props.class
        )}
      >
        <Show when={props.icon}>
          <span class="shrink-0 h-4 w-4">{props.icon}</span>
        </Show>
        <span class="truncate">{props.children}</span>
      </a>
    </Show>
  )
}
