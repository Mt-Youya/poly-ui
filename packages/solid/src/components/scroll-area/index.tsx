import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface ScrollAreaProps {
  class?: string
  children?: JSX.Element
  orientation?: "vertical" | "horizontal" | "both"
  style?: JSX.CSSProperties
}

export function ScrollArea(props: ScrollAreaProps) {
  const [local, rest] = splitProps(props, ["class", "children", "orientation", "style"])
  const orientation = () => local.orientation ?? "vertical"

  return (
    <div class={cn("relative overflow-hidden", local.class)} style={local.style} {...rest}>
      <div
        class={cn(
          "h-full w-full rounded-[inherit]",
          orientation() === "vertical" && "overflow-y-auto overflow-x-hidden",
          orientation() === "horizontal" && "overflow-x-auto overflow-y-hidden",
          orientation() === "both" && "overflow-auto",
          "[&::-webkit-scrollbar]:w-2",
          "[&::-webkit-scrollbar-track]:bg-transparent",
          "[&::-webkit-scrollbar-thumb]:rounded-full",
          "[&::-webkit-scrollbar-thumb]:bg-border",
          "hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/40"
        )}
      >
        {local.children}
      </div>
    </div>
  )
}

export interface ScrollBarProps {
  class?: string
  orientation?: "vertical" | "horizontal"
}

export function ScrollBar(props: ScrollBarProps) {
  const orientation = () => props.orientation ?? "vertical"
  return (
    <div
      class={cn(
        "flex touch-none select-none transition-colors",
        orientation() === "vertical" && "h-full w-2.5 border-l border-l-transparent p-[1px]",
        orientation() === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]",
        props.class
      )}
    >
      <div class="relative flex-1 rounded-full bg-border" />
    </div>
  )
}
