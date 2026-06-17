import { splitProps, type ComponentProps } from "solid-js"
import { cn, textareaVariants } from "@polyui/core"

export function Textarea(props: ComponentProps<"textarea">) {
  const [local, rest] = splitProps(props, ["class"])
  return <textarea class={cn(textareaVariants(), local.class)} {...rest} />
}
