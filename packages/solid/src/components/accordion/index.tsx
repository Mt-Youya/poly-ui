import { Accordion } from "@kobalte/core"
import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface AccordionRootProps {
  class?: string
  children?: JSX.Element
  collapsible?: boolean
  multiple?: boolean
  defaultValue?: string[]
  value?: string[]
  onValueChange?: (value: string[]) => void
}

export function AccordionRoot(props: AccordionRootProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <Accordion.Root class={cn("w-full", local.class)} {...rest} />
}

export interface AccordionItemProps {
  class?: string
  children?: JSX.Element
  value: string
  disabled?: boolean
}

export function AccordionItem(props: AccordionItemProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <Accordion.Item class={cn("border-b border-border", local.class)} {...rest} />
}

export interface AccordionTriggerProps {
  class?: string
  children?: JSX.Element
}

export function AccordionTrigger(props: AccordionTriggerProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Accordion.Header class="flex">
      <Accordion.Trigger
        class={cn(
          "flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline [&[data-expanded]>svg]:rotate-180",
          local.class
        )}
        {...rest}
      >
        {local.children}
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
          class="h-4 w-4 shrink-0 transition-transform duration-200"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </Accordion.Trigger>
    </Accordion.Header>
  )
}

export interface AccordionContentProps {
  class?: string
  children?: JSX.Element
}

export function AccordionContent(props: AccordionContentProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <Accordion.Content
      class={cn(
        "overflow-hidden text-sm data-[expanded]:animate-accordion-down data-[closed]:animate-accordion-up",
        local.class
      )}
      {...rest}
    >
      <div class="pb-4 pt-0">{local.children}</div>
    </Accordion.Content>
  )
}
