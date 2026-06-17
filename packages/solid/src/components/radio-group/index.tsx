import { RadioGroup } from "@kobalte/core"
import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface RadioGroupRootProps {
  class?: string
  children?: JSX.Element
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  disabled?: boolean
  orientation?: "horizontal" | "vertical"
  name?: string
}

export function RadioGroupRoot(props: RadioGroupRootProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <RadioGroup.Root class={cn("grid gap-2", local.class)} {...rest} />
}

export interface RadioGroupItemProps {
  class?: string
  children?: JSX.Element
  value: string
  disabled?: boolean
}

export function RadioGroupItem(props: RadioGroupItemProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <RadioGroup.Item class={cn("flex items-center space-x-2", local.class)} {...rest}>
      <RadioGroup.ItemInput class="sr-only" />
      <RadioGroup.ItemControl
        class={cn(
          "aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[checked]:bg-primary"
        )}
      >
        <RadioGroup.ItemIndicator class="flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="fill-white"
          >
            <circle cx="12" cy="12" r="6" />
          </svg>
        </RadioGroup.ItemIndicator>
      </RadioGroup.ItemControl>
      <RadioGroup.ItemLabel class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
        {local.children}
      </RadioGroup.ItemLabel>
    </RadioGroup.Item>
  )
}

export interface RadioGroupLabelProps {
  class?: string
  children?: JSX.Element
}

export function RadioGroupLabel(props: RadioGroupLabelProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <RadioGroup.Label class={cn("text-sm font-medium leading-none", local.class)} {...rest} />
}

export interface RadioGroupDescriptionProps {
  class?: string
  children?: JSX.Element
}

export function RadioGroupDescription(props: RadioGroupDescriptionProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <RadioGroup.Description class={cn("text-xs text-muted-foreground", local.class)} {...rest} />
}
