import { splitProps, type ComponentProps } from "solid-js"
import { cn, buttonVariants } from "@polyui/core"
import type { VariantProps } from "@polyui/core"

export interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {}

export function Button(props: ButtonProps) {
  const [local, rest] = splitProps(props, ["variant", "size", "class"])
  return <button class={cn(buttonVariants({ variant: local.variant, size: local.size }), local.class)} {...rest} />
}
