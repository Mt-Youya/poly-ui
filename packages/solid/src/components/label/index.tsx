import { splitProps, type ComponentProps } from "solid-js"
import { cn, labelVariants } from "@polyui/core"

export function Label(props: ComponentProps<"label">) {
  const [local, rest] = splitProps(props, ["class"])
  return <label class={cn(labelVariants(), local.class)} {...rest} />
}
