import { Collapsible } from "@kobalte/core"
import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export const CollapsibleRoot = Collapsible.Root
export const CollapsibleTrigger = Collapsible.Trigger

export interface CollapsibleContentProps {
  class?: string
  children?: JSX.Element
}

export function CollapsibleContent(props: CollapsibleContentProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Collapsible.Content
      class={cn(
        "overflow-hidden text-sm data-[expanded]:animate-collapsible-down data-[closed]:animate-collapsible-up",
        local.class
      )}
      {...rest}
    >
      {local.children}
    </Collapsible.Content>
  )
}
