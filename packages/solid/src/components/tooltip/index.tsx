import { splitProps, type ComponentProps } from "solid-js"
import { Tooltip as KTooltip } from "@kobalte/core/tooltip"
import { cn, tooltipVariants } from "@polyui/core"

const { content } = tooltipVariants()

export const TooltipProvider = KTooltip
export const Tooltip = KTooltip
export const TooltipTrigger = KTooltip.Trigger

export function TooltipContent(props: ComponentProps<typeof KTooltip.Content>) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <KTooltip.Portal>
      <KTooltip.Content class={cn(content(), local.class)} {...rest} />
    </KTooltip.Portal>
  )
}
