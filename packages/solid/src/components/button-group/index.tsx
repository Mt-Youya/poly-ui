import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface ButtonGroupProps {
  class?: string
  children?: JSX.Element
  orientation?: "horizontal" | "vertical"
  attached?: boolean
}

export function ButtonGroup(props: ButtonGroupProps) {
  const [local, rest] = splitProps(props, ["class", "children", "orientation", "attached"])
  const isVertical = () => local.orientation === "vertical"
  const isAttached = () => local.attached ?? false

  return (
    <div
      role="group"
      class={cn(
        "inline-flex",
        isVertical() ? "flex-col" : "flex-row",
        isAttached() &&
          !isVertical() &&
          "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>*:not(:first-child)]:-ml-px",
        isAttached() &&
          isVertical() &&
          "[&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none [&>*:not(:first-child)]:-mt-px",
        !isAttached() && "gap-2",
        local.class
      )}
      {...rest}
    >
      {local.children}
    </div>
  )
}
