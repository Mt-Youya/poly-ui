import { createContext, useContext, splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export type ToggleGroupVariant = "default" | "outline"
export type ToggleGroupSize = "sm" | "md" | "lg"

interface ToggleGroupContextValue {
  variant: ToggleGroupVariant
  size: ToggleGroupSize
}

const ToggleGroupContext = createContext<ToggleGroupContextValue>({
  variant: "default",
  size: "md",
})

export interface ToggleGroupProps {
  class?: string
  children?: JSX.Element
  variant?: ToggleGroupVariant
  size?: ToggleGroupSize
  type?: "single" | "multiple"
  value?: string | string[]
  onValueChange?: (value: string | string[]) => void
  disabled?: boolean
}

export function ToggleGroup(props: ToggleGroupProps) {
  const [local, rest] = splitProps(props, ["class", "children", "variant", "size"])
  return (
    <ToggleGroupContext.Provider value={{ variant: local.variant ?? "default", size: local.size ?? "md" }}>
      <div role="group" class={cn("inline-flex items-center justify-center gap-1", local.class)} {...rest}>
        {local.children}
      </div>
    </ToggleGroupContext.Provider>
  )
}

const sizeClasses: Record<ToggleGroupSize, string> = {
  sm: "h-8 px-2 text-xs",
  md: "h-9 px-3 text-sm",
  lg: "h-10 px-4 text-sm",
}

const variantClasses: Record<ToggleGroupVariant, string> = {
  default:
    "bg-transparent hover:bg-muted hover:text-muted-foreground data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
  outline:
    "border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
}

export interface ToggleGroupItemProps {
  class?: string
  children?: JSX.Element
  value: string
  disabled?: boolean
  pressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  variant?: ToggleGroupVariant
  size?: ToggleGroupSize
}

export function ToggleGroupItem(props: ToggleGroupItemProps) {
  const ctx = useContext(ToggleGroupContext)
  const [local, rest] = splitProps(props, [
    "class",
    "children",
    "value",
    "disabled",
    "pressed",
    "onPressedChange",
    "variant",
    "size",
  ])
  const variant = () => local.variant ?? ctx.variant
  const size = () => local.size ?? ctx.size

  return (
    <button
      type="button"
      role="radio"
      aria-pressed={local.pressed}
      data-state={local.pressed ? "on" : "off"}
      disabled={local.disabled}
      onClick={() => local.onPressedChange?.(!local.pressed)}
      class={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        sizeClasses[size()],
        variantClasses[variant()],
        local.class
      )}
      {...rest}
    >
      {local.children}
    </button>
  )
}
