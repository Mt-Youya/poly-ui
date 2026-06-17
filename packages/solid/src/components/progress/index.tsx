import { splitProps, type ComponentProps } from "solid-js"
import { cn, progressVariants } from "@polyui/core"

const { root, indicator } = progressVariants()

export interface ProgressProps extends ComponentProps<"div"> {
  value?: number
}

export function Progress(props: ProgressProps) {
  const [local, rest] = splitProps(props, ["class", "value"])
  return (
    <div class={cn(root(), local.class)} {...rest}>
      <div class={indicator()} style={{ transform: `translateX(-${100 - (local.value ?? 0)}%)` }} />
    </div>
  )
}
