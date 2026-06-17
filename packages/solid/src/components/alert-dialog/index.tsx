import { Dialog } from "@kobalte/core"
import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export const AlertDialogRoot = Dialog.Root
export const AlertDialogTrigger = Dialog.Trigger

export interface AlertDialogPortalProps {
  children?: JSX.Element
}

export function AlertDialogPortal(props: AlertDialogPortalProps) {
  return <Dialog.Portal>{props.children}</Dialog.Portal>
}

export interface AlertDialogOverlayProps {
  class?: string
}

export function AlertDialogOverlay(props: AlertDialogOverlayProps) {
  return (
    <Dialog.Overlay
      class={cn(
        "fixed inset-0 z-50 bg-black/80 data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[expanded]:fade-in-0",
        props.class
      )}
    />
  )
}

export interface AlertDialogContentProps {
  class?: string
  children?: JSX.Element
}

export function AlertDialogContent(props: AlertDialogContentProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <Dialog.Content
        class={cn(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-border bg-background p-6 shadow-lg duration-200 data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[expanded]:fade-in-0 data-[closed]:zoom-out-95 data-[expanded]:zoom-in-95 sm:rounded-lg",
          local.class
        )}
        {...rest}
      >
        {local.children}
      </Dialog.Content>
    </AlertDialogPortal>
  )
}

export interface AlertDialogHeaderProps {
  class?: string
  children?: JSX.Element
}

export function AlertDialogHeader(props: AlertDialogHeaderProps) {
  return <div class={cn("flex flex-col space-y-2 text-center sm:text-left", props.class)}>{props.children}</div>
}

export interface AlertDialogFooterProps {
  class?: string
  children?: JSX.Element
}

export function AlertDialogFooter(props: AlertDialogFooterProps) {
  return (
    <div class={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", props.class)}>{props.children}</div>
  )
}

export interface AlertDialogTitleProps {
  class?: string
  children?: JSX.Element
}

export function AlertDialogTitle(props: AlertDialogTitleProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <Dialog.Title class={cn("text-lg font-semibold", local.class)} {...rest} />
}

export interface AlertDialogDescriptionProps {
  class?: string
  children?: JSX.Element
}

export function AlertDialogDescription(props: AlertDialogDescriptionProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <Dialog.Description class={cn("text-sm text-muted-foreground", local.class)} {...rest} />
}

export interface AlertDialogActionProps {
  class?: string
  children?: JSX.Element
  onClick?: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>
}

export function AlertDialogAction(props: AlertDialogActionProps) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <button
      class={cn(
        "inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        local.class
      )}
      {...rest}
    />
  )
}

export interface AlertDialogCancelProps {
  class?: string
  children?: JSX.Element
  onClick?: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>
}

export function AlertDialogCancel(props: AlertDialogCancelProps) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <button
      class={cn(
        "mt-2 inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 sm:mt-0",
        local.class
      )}
      {...rest}
    />
  )
}
