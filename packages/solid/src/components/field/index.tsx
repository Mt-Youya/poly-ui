import { Show, splitProps, createUniqueId } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface FieldProps {
  class?: string
  children?: JSX.Element
  label?: string
  description?: string
  error?: string
  required?: boolean
  htmlFor?: string
}

export function Field(props: FieldProps) {
  const uid = createUniqueId()
  const fieldId = () => props.htmlFor ?? uid

  return (
    <div class={cn("space-y-2", props.class)}>
      <Show when={props.label}>
        <label
          for={fieldId()}
          class={cn(
            "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
            props.error && "text-destructive"
          )}
        >
          {props.label}
          <Show when={props.required}>
            <span class="ml-1 text-destructive" aria-hidden="true">
              *
            </span>
          </Show>
        </label>
      </Show>
      {props.children}
      <Show when={props.description && !props.error}>
        <p class="text-xs text-muted-foreground">{props.description}</p>
      </Show>
      <Show when={props.error}>
        <p class="text-xs text-destructive" role="alert">
          {props.error}
        </p>
      </Show>
    </div>
  )
}

export interface FieldLabelProps {
  class?: string
  children?: JSX.Element
  for?: string
}

export function FieldLabel(props: FieldLabelProps) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <label
      class={cn(
        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        local.class
      )}
      {...rest}
    />
  )
}

export interface FieldMessageProps {
  class?: string
  children?: JSX.Element
  variant?: "default" | "error"
}

export function FieldMessage(props: FieldMessageProps) {
  return (
    <p class={cn("text-xs", props.variant === "error" ? "text-destructive" : "text-muted-foreground", props.class)}>
      {props.children}
    </p>
  )
}
