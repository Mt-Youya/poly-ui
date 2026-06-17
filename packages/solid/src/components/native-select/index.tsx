import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface NativeSelectProps {
  class?: string
  wrapperClass?: string
  children?: JSX.Element
  value?: string | number
  onChange?: JSX.EventHandlerUnion<HTMLSelectElement, Event>
  disabled?: boolean
  required?: boolean
  name?: string
  id?: string
  multiple?: boolean
  size?: number
}

export function NativeSelect(props: NativeSelectProps) {
  const [local, rest] = splitProps(props, ["class", "wrapperClass"])
  return (
    <div class={cn("relative", local.wrapperClass)}>
      <select
        class={cn(
          "flex h-9 w-full appearance-none rounded-md border border-input bg-background px-3 py-2 pr-8 text-sm shadow-sm ring-offset-background focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          local.class
        )}
        {...rest}
      />
      <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-muted-foreground">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="h-4 w-4"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  )
}
