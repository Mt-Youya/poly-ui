import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface InputGroupProps {
  class?: string
  children?: JSX.Element
}

export function InputGroup(props: InputGroupProps) {
  return (
    <div
      class={cn(
        "flex items-center rounded-md border border-input bg-background shadow-sm focus-within:ring-1 focus-within:ring-ring",
        props.class
      )}
    >
      {props.children}
    </div>
  )
}

export interface InputAddonProps {
  class?: string
  children?: JSX.Element
  placement?: "left" | "right"
}

export function InputAddon(props: InputAddonProps) {
  const isRight = () => props.placement === "right"
  return (
    <div
      class={cn(
        "flex shrink-0 items-center px-3 text-sm text-muted-foreground",
        isRight() ? "border-l border-input" : "border-r border-input",
        props.class
      )}
    >
      {props.children}
    </div>
  )
}

export interface InputGroupInputProps {
  class?: string
  placeholder?: string
  value?: string
  onInput?: JSX.EventHandlerUnion<HTMLInputElement, InputEvent>
  onChange?: JSX.EventHandlerUnion<HTMLInputElement, Event>
  disabled?: boolean
  type?: string
  name?: string
  id?: string
}

export function InputGroupInput(props: InputGroupInputProps) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <input
      class={cn(
        "flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        local.class
      )}
      {...rest}
    />
  )
}
