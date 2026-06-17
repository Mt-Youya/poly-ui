import { Dialog } from "@kobalte/core"
import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export const SheetRoot = Dialog.Root
export const SheetTrigger = Dialog.Trigger
export const SheetClose = Dialog.CloseButton

export interface SheetOverlayProps {
  class?: string
}

export function SheetOverlay(props: SheetOverlayProps) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <Dialog.Overlay
      class={cn(
        "fixed inset-0 z-50 bg-black/80 data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[expanded]:fade-in-0",
        local.class
      )}
      {...rest}
    />
  )
}

export type SheetSide = "top" | "bottom" | "left" | "right"

const sheetSideVariants: Record<SheetSide, string> = {
  top: "inset-x-0 top-0 border-b data-[closed]:slide-out-to-top data-[expanded]:slide-in-from-top",
  bottom: "inset-x-0 bottom-0 border-t data-[closed]:slide-out-to-bottom data-[expanded]:slide-in-from-bottom",
  left: "inset-y-0 left-0 h-full w-3/4 border-r data-[closed]:slide-out-to-left data-[expanded]:slide-in-from-left sm:max-w-sm",
  right:
    "inset-y-0 right-0 h-full w-3/4 border-l data-[closed]:slide-out-to-right data-[expanded]:slide-in-from-right sm:max-w-sm",
}

export interface SheetContentProps {
  class?: string
  children?: JSX.Element
  side?: SheetSide
}

export function SheetContent(props: SheetContentProps) {
  const [local, rest] = splitProps(props, ["class", "children", "side"])
  const side = () => local.side ?? "right"
  return (
    <Dialog.Portal>
      <SheetOverlay />
      <Dialog.Content
        class={cn(
          "fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:duration-300 data-[expanded]:duration-500",
          sheetSideVariants[side()],
          local.class
        )}
        {...rest}
      >
        {local.children}
        <Dialog.CloseButton class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none">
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
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
          <span class="sr-only">Close</span>
        </Dialog.CloseButton>
      </Dialog.Content>
    </Dialog.Portal>
  )
}

export interface SheetHeaderProps {
  class?: string
  children?: JSX.Element
}

export function SheetHeader(props: SheetHeaderProps) {
  return <div class={cn("flex flex-col space-y-2 text-center sm:text-left", props.class)}>{props.children}</div>
}

export interface SheetFooterProps {
  class?: string
  children?: JSX.Element
}

export function SheetFooter(props: SheetFooterProps) {
  return (
    <div class={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", props.class)}>{props.children}</div>
  )
}

export interface SheetTitleProps {
  class?: string
  children?: JSX.Element
}

export function SheetTitle(props: SheetTitleProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <Dialog.Title class={cn("text-lg font-semibold text-foreground", local.class)} {...rest} />
}

export interface SheetDescriptionProps {
  class?: string
  children?: JSX.Element
}

export function SheetDescription(props: SheetDescriptionProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <Dialog.Description class={cn("text-sm text-muted-foreground", local.class)} {...rest} />
}
