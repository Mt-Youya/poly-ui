import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export type ToggleVariant = "default" | "outline"
export type ToggleSize = "sm" | "md" | "lg"

export interface ToggleProps {
  class?: string
  children?: JSX.Element
  pressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  variant?: ToggleVariant
  size?: ToggleSize
  disabled?: boolean
  "aria-label"?: string
}

const variantClasses: Record<ToggleVariant, string> = {
  default:
    "bg-transparent hover:bg-muted hover:text-muted-foreground data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
  outline:
    "border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
}

const sizeClasses: Record<ToggleSize, string> = {
  sm: "h-8 rounded-md px-2 text-xs",
  md: "h-9 px-3 text-sm",
  lg: "h-10 rounded-md px-4 text-sm",
}

export function Toggle(props: ToggleProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "children",
    "pressed",
    "onPressedChange",
    "variant",
    "size",
    "disabled",
    "aria-label",
  ])
  const variant = () => local.variant ?? "default"
  const size = () => local.size ?? "md"

  return (
    <button
      type="button"
      role="switch"
      aria-pressed={local.pressed}
      aria-label={local["aria-label"]}
      data-state={local.pressed ? "on" : "off"}
      disabled={local.disabled}
      onClick={() => local.onPressedChange?.(!local.pressed)}
      class={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        variantClasses[variant()],
        sizeClasses[size()],
        local.class
      )}
      {...rest}
    >
      {local.children}
    </button>
  )
}
