import { splitProps, type ComponentProps } from "solid-js"
import { cn } from "@polyui/core"

export function Card(props: ComponentProps<"div">) {
  const [local, rest] = splitProps(props, ["class"])
  return <div class={cn("rounded-xl border bg-card text-card-foreground shadow", local.class)} {...rest} />
}
export function CardHeader(props: ComponentProps<"div">) {
  const [local, rest] = splitProps(props, ["class"])
  return <div class={cn("flex flex-col space-y-1.5 p-6", local.class)} {...rest} />
}
export function CardTitle(props: ComponentProps<"div">) {
  const [local, rest] = splitProps(props, ["class"])
  return <div class={cn("font-semibold leading-none tracking-tight", local.class)} {...rest} />
}
export function CardContent(props: ComponentProps<"div">) {
  const [local, rest] = splitProps(props, ["class"])
  return <div class={cn("p-6 pt-0", local.class)} {...rest} />
}
