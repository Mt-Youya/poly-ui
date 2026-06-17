import { splitProps } from "solid-js"
import { cn, separatorVariants } from "@polyui/core"

export function Separator(props: { orientation?: "horizontal" | "vertical"; decorative?: boolean; class?: string }) {
  const [local, rest] = splitProps(props, ["orientation", "decorative", "class"])
  return (
    <hr
      role={local.decorative ? "none" : "separator"}
      class={cn(separatorVariants({ orientation: local.orientation ?? "horizontal" }), local.class)}
      {...rest}
    />
  )
}
