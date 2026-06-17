import { splitProps } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface TableProps {
  class?: string
  children?: JSX.Element
  wrapperClass?: string
}

export function Table(props: TableProps) {
  const [local, rest] = splitProps(props, ["class", "wrapperClass", "children"])
  return (
    <div class={cn("relative w-full overflow-auto", local.wrapperClass)}>
      <table class={cn("w-full caption-bottom text-sm", local.class)} {...rest}>
        {local.children}
      </table>
    </div>
  )
}

export interface TableHeaderProps {
  class?: string
  children?: JSX.Element
}

export function TableHeader(props: TableHeaderProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <thead class={cn("[&_tr]:border-b", local.class)} {...rest} />
}

export interface TableBodyProps {
  class?: string
  children?: JSX.Element
}

export function TableBody(props: TableBodyProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <tbody class={cn("[&_tr:last-child]:border-0", local.class)} {...rest} />
}

export interface TableFooterProps {
  class?: string
  children?: JSX.Element
}

export function TableFooter(props: TableFooterProps) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <tfoot class={cn("border-t border-border bg-muted/50 font-medium [&>tr]:last:border-b-0", local.class)} {...rest} />
  )
}

export interface TableRowProps {
  class?: string
  children?: JSX.Element
}

export function TableRow(props: TableRowProps) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <tr
      class={cn(
        "border-b border-border transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
        local.class
      )}
      {...rest}
    />
  )
}

export interface TableHeadProps {
  class?: string
  children?: JSX.Element
}

export function TableHead(props: TableHeadProps) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <th
      class={cn(
        "h-10 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
        local.class
      )}
      {...rest}
    />
  )
}

export interface TableCellProps {
  class?: string
  children?: JSX.Element
  colSpan?: number
}

export function TableCell(props: TableCellProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <td class={cn("p-4 align-middle [&:has([role=checkbox])]:pr-0", local.class)} {...rest} />
}

export interface TableCaptionProps {
  class?: string
  children?: JSX.Element
}

export function TableCaption(props: TableCaptionProps) {
  const [local, rest] = splitProps(props, ["class"])
  return <caption class={cn("mt-4 text-sm text-muted-foreground", local.class)} {...rest} />
}
