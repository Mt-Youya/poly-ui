import { splitProps, type ComponentProps } from "solid-js"
import { Popover as KPopover } from "@kobalte/core/popover"
import { cn, popoverVariants } from "@polyui/core"

const { content } = popoverVariants()

export const Popover = KPopover
export const PopoverTrigger = KPopover.Trigger
export const PopoverClose = KPopover.CloseButton

export function PopoverContent(props: ComponentProps<typeof KPopover.Content>) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <KPopover.Portal>
      <KPopover.Content class={cn(content(), local.class)} {...rest} />
    </KPopover.Portal>
  )
}
