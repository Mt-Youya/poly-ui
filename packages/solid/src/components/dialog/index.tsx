import { splitProps, type ComponentProps } from "solid-js"
import { Dialog as KDialog } from "@kobalte/core/dialog"
import { X } from "lucide-solid"
import { cn } from "@polyui/core"

export const Dialog = KDialog
export const DialogTrigger = KDialog.Trigger
export const DialogClose = KDialog.CloseButton

export function DialogContent(props: ComponentProps<typeof KDialog.Content>) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <KDialog.Portal>
      <KDialog.Overlay class="fixed inset-0 z-50 bg-black/80 ui-not-expanded:animate-out ui-expanded:animate-in" />
      <KDialog.Content
        class={cn(
          "fixed left-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 border bg-background p-6 shadow-lg sm:rounded-lg",
          local.class
        )}
        {...rest}
      >
        {local.children}
        <KDialog.CloseButton class="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100">
          <X class="h-4 w-4" />
          <span class="sr-only">Close</span>
        </KDialog.CloseButton>
      </KDialog.Content>
    </KDialog.Portal>
  )
}

export function DialogTitle(props: ComponentProps<typeof KDialog.Title>) {
  const [local, rest] = splitProps(props, ["class"])
  return <KDialog.Title class={cn("text-lg font-semibold leading-none tracking-tight", local.class)} {...rest} />
}

export function DialogDescription(props: ComponentProps<typeof KDialog.Description>) {
  const [local, rest] = splitProps(props, ["class"])
  return <KDialog.Description class={cn("text-sm text-muted-foreground", local.class)} {...rest} />
}
