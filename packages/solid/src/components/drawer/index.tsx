import { Show, splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export type DrawerSide = "bottom" | "top" | "left" | "right"

const sideVariants: Record<DrawerSide, string> = {
  bottom: "inset-x-0 bottom-0 rounded-t-[10px] border-t",
  top: "inset-x-0 top-0 rounded-b-[10px] border-b",
  left: "inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
  right: "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
}

export interface DrawerProps {
  open: boolean
  onClose: () => void
  side?: DrawerSide
  class?: string
  children?: JSX.Element
}

export function Drawer(props: DrawerProps) {
  return (
    <Show when={props.open}>
      {/* Overlay */}
      <div class="fixed inset-0 z-50 bg-black/80" onClick={props.onClose} aria-hidden="true" />
      {/* Panel */}
      <div
        class={cn(
          "fixed z-50 flex flex-col bg-background border-border",
          sideVariants[props.side ?? "bottom"],
          props.class
        )}
        role="dialog"
        aria-modal="true"
      >
        <Show when={(props.side ?? "bottom") === "bottom" || props.side === "top"}>
          <div class="mx-auto mt-4 h-2 w-[100px] rounded-full bg-muted" />
        </Show>
        {props.children}
      </div>
    </Show>
  )
}

export interface DrawerHeaderProps {
  class?: string
  children?: JSX.Element
}

export function DrawerHeader(props: DrawerHeaderProps) {
  return <div class={cn("grid gap-1.5 p-4 text-center sm:text-left", props.class)}>{props.children}</div>
}

export interface DrawerFooterProps {
  class?: string
  children?: JSX.Element
}

export function DrawerFooter(props: DrawerFooterProps) {
  return <div class={cn("mt-auto flex flex-col gap-2 p-4", props.class)}>{props.children}</div>
}

export interface DrawerTitleProps {
  class?: string
  children?: JSX.Element
}

export function DrawerTitle(props: DrawerTitleProps) {
  return <h2 class={cn("text-lg font-semibold leading-none tracking-tight", props.class)}>{props.children}</h2>
}

export interface DrawerDescriptionProps {
  class?: string
  children?: JSX.Element
}

export function DrawerDescription(props: DrawerDescriptionProps) {
  return <p class={cn("text-sm text-muted-foreground", props.class)}>{props.children}</p>
}
