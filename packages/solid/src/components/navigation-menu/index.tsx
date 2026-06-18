// NavigationMenu is available at runtime in @kobalte/core >=0.11.
// If the installed peer's type declarations are older, suppress the module error.
// @ts-expect-error TS2305
import { NavigationMenu } from "@kobalte/core"
import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface NavigationMenuRootProps {
  class?: string
  children?: JSX.Element
}

export function NavigationMenuRoot(props: NavigationMenuRootProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <NavigationMenu.Root
      class={cn("relative z-10 flex max-w-max flex-1 items-center justify-center", local.class)}
      {...rest}
    >
      {local.children}
      <NavigationMenuViewport />
    </NavigationMenu.Root>
  )
}

export const NavigationMenuList = NavigationMenu.List
export const NavigationMenuItem = NavigationMenu.Item

export interface NavigationMenuTriggerProps {
  class?: string
  children?: JSX.Element
}

export function NavigationMenuTrigger(props: NavigationMenuTriggerProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <NavigationMenu.Trigger
      class={cn(
        "group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[expanded]:bg-accent/50",
        local.class
      )}
      {...rest}
    >
      {local.children}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="relative top-[1px] ml-1 h-3 w-3 transition duration-300 group-data-[expanded]:rotate-180"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </NavigationMenu.Trigger>
  )
}

export interface NavigationMenuContentProps {
  class?: string
  children?: JSX.Element
}

export function NavigationMenuContent(props: NavigationMenuContentProps) {
  const [local, rest] = splitProps(props, ["class", "children"])
  return (
    <NavigationMenu.Content class={cn("left-0 top-0 w-full md:absolute md:w-auto", local.class)} {...rest}>
      {local.children}
    </NavigationMenu.Content>
  )
}

export interface NavigationMenuLinkProps {
  class?: string
  children?: JSX.Element
  href?: string
}

export function NavigationMenuLink(props: NavigationMenuLinkProps) {
  return (
    <a
      href={props.href}
      class={cn(
        "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
        props.class
      )}
    >
      {props.children}
    </a>
  )
}

export interface NavigationMenuViewportProps {
  class?: string
}

export function NavigationMenuViewport(props: NavigationMenuViewportProps) {
  return (
    <div class={cn("absolute left-0 top-full flex justify-center", props.class)}>
      <NavigationMenu.Viewport class="origin-top-center relative mt-1.5 h-[var(--kb-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-lg data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:zoom-out-95 data-[expanded]:zoom-in-90 md:w-[var(--kb-navigation-menu-viewport-width)]" />
    </div>
  )
}

export interface NavigationMenuIndicatorProps {
  class?: string
}

export function NavigationMenuIndicator(props: NavigationMenuIndicatorProps) {
  return (
    <NavigationMenu.Indicator
      class={cn(
        "top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden data-[expanded]:animate-in data-[closed]:animate-out data-[closed]:fade-out data-[expanded]:fade-in",
        props.class
      )}
    >
      <div class="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
    </NavigationMenu.Indicator>
  )
}
