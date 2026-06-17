import { createSignal, createEffect, onCleanup, children, splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface CarouselProps {
  class?: string
  children?: JSX.Element
}

export function Carousel(props: CarouselProps) {
  return <div class={cn("relative", props.class)}>{props.children}</div>
}

export interface CarouselContentProps {
  class?: string
  children?: JSX.Element
}

export function CarouselContent(props: CarouselContentProps) {
  return (
    <div class="overflow-hidden">
      <div class={cn("flex -ml-4", props.class)}>{props.children}</div>
    </div>
  )
}

export interface CarouselItemProps {
  class?: string
  children?: JSX.Element
}

export function CarouselItem(props: CarouselItemProps) {
  return (
    <div role="group" aria-roledescription="slide" class={cn("min-w-0 shrink-0 grow-0 basis-full pl-4", props.class)}>
      {props.children}
    </div>
  )
}

export interface CarouselPreviousProps {
  class?: string
  onClick?: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>
  disabled?: boolean
}

export function CarouselPrevious(props: CarouselPreviousProps) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <button
      aria-label="Previous slide"
      class={cn(
        "absolute left-[-12px] top-1/2 -translate-y-1/2 h-8 w-8 rounded-full border border-input bg-background shadow-sm inline-flex items-center justify-center hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:pointer-events-none",
        local.class
      )}
      {...rest}
    >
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
      >
        <path d="m15 18-6-6 6-6" />
      </svg>
    </button>
  )
}

export interface CarouselNextProps {
  class?: string
  onClick?: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>
  disabled?: boolean
}

export function CarouselNext(props: CarouselNextProps) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <button
      aria-label="Next slide"
      class={cn(
        "absolute right-[-12px] top-1/2 -translate-y-1/2 h-8 w-8 rounded-full border border-input bg-background shadow-sm inline-flex items-center justify-center hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:pointer-events-none",
        local.class
      )}
      {...rest}
    >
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
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </button>
  )
}
