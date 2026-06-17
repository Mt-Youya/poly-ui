import { splitProps, type ComponentProps } from "solid-js"
import { cn, avatarVariants } from "@polyui/core"

const { root, image, fallback } = avatarVariants()

export function Avatar(props: ComponentProps<"span">) {
  const [local, rest] = splitProps(props, ["class"])
  return <span class={cn(root(), local.class)} {...rest} />
}

export function AvatarImage(props: ComponentProps<"img">) {
  const [local, rest] = splitProps(props, ["class"])
  return <img class={cn(image(), local.class)} {...rest} />
}

export function AvatarFallback(props: ComponentProps<"span">) {
  const [local, rest] = splitProps(props, ["class"])
  return <span class={cn(fallback(), local.class)} {...rest} />
}
