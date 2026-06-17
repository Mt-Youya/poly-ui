import { Show, splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface ResizablePanelGroupProps {
  class?: string
  children?: JSX.Element
  direction?: "horizontal" | "vertical"
  style?: JSX.CSSProperties
}

export function ResizablePanelGroup(props: ResizablePanelGroupProps) {
  const [local, rest] = splitProps(props, ["class", "direction", "style"])
  return (
    <div
      data-panel-group-direction={local.direction ?? "horizontal"}
      class={cn("flex h-full w-full", (local.direction ?? "horizontal") === "vertical" && "flex-col", local.class)}
      style={local.style}
      {...rest}
    />
  )
}

export interface ResizablePanelProps {
  class?: string
  children?: JSX.Element
  defaultSize?: number
  minSize?: number
  maxSize?: number
  style?: JSX.CSSProperties
}

export function ResizablePanel(props: ResizablePanelProps) {
  const [local, rest] = splitProps(props, ["class", "defaultSize", "minSize", "maxSize", "style"])
  return (
    <div
      class={cn("overflow-hidden", local.class)}
      style={{
        ...(local.defaultSize != null ? { "flex-basis": `${local.defaultSize}%` } : {}),
        ...(local.minSize != null ? { "min-width": `${local.minSize}%` } : {}),
        ...(local.maxSize != null ? { "max-width": `${local.maxSize}%` } : {}),
        ...((local.style as object) ?? {}),
      }}
      {...rest}
    />
  )
}

export interface ResizableHandleProps {
  class?: string
  withHandle?: boolean
}

export function ResizableHandle(props: ResizableHandleProps) {
  return (
    <div
      class={cn(
        "relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full",
        props.class
      )}
    >
      <Show when={props.withHandle}>
        <div class="z-10 flex h-4 w-3 items-center justify-center rounded-sm border border-border bg-border">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="9" cy="12" r="1" />
            <circle cx="9" cy="5" r="1" />
            <circle cx="9" cy="19" r="1" />
            <circle cx="15" cy="12" r="1" />
            <circle cx="15" cy="5" r="1" />
            <circle cx="15" cy="19" r="1" />
          </svg>
        </div>
      </Show>
    </div>
  )
}
