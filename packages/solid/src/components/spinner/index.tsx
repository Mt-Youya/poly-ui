import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export type SpinnerSize = "xs" | "sm" | "md" | "lg" | "xl"

export interface SpinnerProps {
  class?: string
  size?: SpinnerSize
  label?: string
}

const sizeMap: Record<SpinnerSize, string> = {
  xs: "h-3 w-3",
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-8 w-8",
  xl: "h-12 w-12",
}

export function Spinner(props: SpinnerProps) {
  const size = () => props.size ?? "md"
  return (
    <span
      role="status"
      aria-label={props.label ?? "Loading"}
      class={cn("inline-flex items-center justify-center", props.class)}
    >
      <svg
        class={cn("animate-spin text-current", sizeMap[size()])}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      <span class="sr-only">{props.label ?? "Loading..."}</span>
    </span>
  )
}
