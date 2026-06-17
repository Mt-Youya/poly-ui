import { splitProps, type ComponentProps } from "solid-js"
import { cn, badgeVariants } from "@polyui/core"
import type { VariantProps } from "@polyui/core"

export interface BadgeProps extends ComponentProps<"div">, VariantProps<typeof badgeVariants> {}

export function Badge(props: BadgeProps) {
  const [local, rest] = splitProps(props, ["variant", "class"])
  return <div class={cn(badgeVariants({ variant: local.variant }), local.class)} {...rest} />
}
