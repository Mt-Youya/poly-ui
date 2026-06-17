import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export type Direction = "ltr" | "rtl"

export interface DirectionProps {
  dir?: Direction
  class?: string
  children?: JSX.Element
}

export function Direction(props: DirectionProps) {
  const [local, rest] = splitProps(props, ["dir", "class", "children"])
  return (
    <div dir={local.dir ?? "ltr"} class={cn(local.class)} {...rest}>
      {local.children}
    </div>
  )
}
