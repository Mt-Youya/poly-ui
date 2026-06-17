import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface AspectRatioProps {
  ratio?: number
  class?: string
  children?: JSX.Element
  style?: JSX.CSSProperties
}

export function AspectRatio(props: AspectRatioProps) {
  const [local, rest] = splitProps(props, ["ratio", "class", "children", "style"])
  const ratio = () => local.ratio ?? 1
  return (
    <div
      class={cn("relative w-full overflow-hidden", local.class)}
      style={{ "padding-bottom": `${(1 / ratio()) * 100}%`, ...(local.style as object) }}
      {...rest}
    >
      <div class="absolute inset-0 h-full w-full">{local.children}</div>
    </div>
  )
}
