import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface BreadcrumbProps {
  class?: string
  children?: JSX.Element
}

export function Breadcrumb(props: BreadcrumbProps) {
  return (
    <nav aria-label="breadcrumb" class={cn(props.class)}>
      {props.children}
    </nav>
  )
}

export interface BreadcrumbListProps {
  class?: string
  children?: JSX.Element
}

export function BreadcrumbList(props: BreadcrumbListProps) {
  return (
    <ol
      class={cn(
        "flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5",
        props.class
      )}
    >
      {props.children}
    </ol>
  )
}

export interface BreadcrumbItemProps {
  class?: string
  children?: JSX.Element
}

export function BreadcrumbItem(props: BreadcrumbItemProps) {
  return <li class={cn("inline-flex items-center gap-1.5", props.class)}>{props.children}</li>
}

export interface BreadcrumbLinkProps {
  class?: string
  children?: JSX.Element
  href?: string
  isCurrentPage?: boolean
}

export function BreadcrumbLink(props: BreadcrumbLinkProps) {
  const [local, rest] = splitProps(props, ["class", "isCurrentPage", "children"])
  return (
    <a
      aria-current={local.isCurrentPage ? "page" : undefined}
      class={cn(
        "transition-colors hover:text-foreground",
        local.isCurrentPage && "pointer-events-none font-normal text-foreground",
        local.class
      )}
      {...rest}
    >
      {local.children}
    </a>
  )
}

export interface BreadcrumbSeparatorProps {
  class?: string
  children?: JSX.Element
}

export function BreadcrumbSeparator(props: BreadcrumbSeparatorProps) {
  return (
    <li role="presentation" aria-hidden="true" class={cn("[&>svg]:size-3.5", props.class)}>
      {props.children ?? (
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
      )}
    </li>
  )
}

export interface BreadcrumbEllipsisProps {
  class?: string
}

export function BreadcrumbEllipsis(props: BreadcrumbEllipsisProps) {
  return (
    <span role="presentation" aria-hidden="true" class={cn("flex h-9 w-9 items-center justify-center", props.class)}>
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
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
        <circle cx="5" cy="12" r="1" />
      </svg>
      <span class="sr-only">More</span>
    </span>
  )
}
