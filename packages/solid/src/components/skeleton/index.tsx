import { splitProps, type ComponentProps } from "solid-js"
import { cn, skeletonVariants } from "@polyui/core"

export function Skeleton(props: ComponentProps<"div">) {
  const [local, rest] = splitProps(props, ["class"])
  return <div class={cn(skeletonVariants(), local.class)} {...rest} />
}
