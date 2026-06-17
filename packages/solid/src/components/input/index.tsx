import { splitProps, type ComponentProps } from "solid-js"
import { cn, inputVariants } from "@polyui/core"

export function Input(props: ComponentProps<"input">) {
  const [local, rest] = splitProps(props, ["class"])
  return <input class={cn(inputVariants(), local.class)} {...rest} />
}
