import { HoverCard } from "@kobalte/core"
import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export const HoverCardRoot = HoverCard.Root
export const HoverCardTrigger = HoverCard.Trigger

export interface HoverCardContentProps {
  class?: string
  children?: JSX.Element
  sideOffset?: number
  align?: "start" | "center" | "end"
}

export function HoverCardContent(props: HoverCardContentProps) {
  const [local, rest] = splitProps(props, ["class", "children", "sideOffset", "align"])
  return (
    <HoverCard.Portal>
      <HoverCard.Content
        sideOffset={local.sideOffset ?? 4}
        class={cn(
          "z-50 w-64 rounded-md border border-border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[expanded]:fade-in-0 data-[closed]:zoom-out-95 data-[expanded]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          local.class
        )}
        {...rest}
      >
        {local.children}
      </HoverCard.Content>
    </HoverCard.Portal>
  )
}
