import { splitProps, type ComponentProps } from "solid-js"
import { cn, alertVariants, type AlertVariants } from "@polyui/core"

const { title, description } = alertVariants()

export interface AlertProps extends ComponentProps<"div">, AlertVariants {}

export function Alert(props: AlertProps) {
  const [local, rest] = splitProps(props, ["class", "variant"])
  const { root } = alertVariants({ variant: local.variant })
  return <div role="alert" class={cn(root(), local.class)} {...rest} />
}

export function AlertTitle(props: ComponentProps<"h5">) {
  const [local, rest] = splitProps(props, ["class"])
  return <h5 class={cn(title(), local.class)} {...rest} />
}

export function AlertDescription(props: ComponentProps<"div">) {
  const [local, rest] = splitProps(props, ["class"])
  return <div class={cn(description(), local.class)} {...rest} />
}
