import * as React from "react"
import { cn } from "@polyui/core/lib/utils"

export interface DotBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  count?: number
  /** Hide dot when count is 0 */
  hideWhenZero?: boolean
  /** Cap displayed number — shows "99+" above this value */
  max?: number
}

/**
 * DotBadge — notification dot that wraps any element.
 *
 * @example
 * <DotBadge count={3}>
 *   <BellIcon />
 * </DotBadge>
 */
export function DotBadge({ count, hideWhenZero = true, max = 99, children, className, ...props }: DotBadgeProps) {
  const show = count === undefined ? true : !(hideWhenZero && count === 0)
  const label = count === undefined ? "" : count > max ? `${max}+` : String(count)

  return (
    <span className={cn("relative inline-flex", className)} {...props}>
      {children}
      {show && (
        <span
          aria-label={count !== undefined ? `${count} notifications` : undefined}
          className={cn(
            "absolute -top-1 -right-1 z-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-mono leading-none",
            label ? "min-w-[1.1rem] h-[1.1rem] px-1 text-[0.6rem]" : "size-2"
          )}
        >
          {label}
        </span>
      )}
    </span>
  )
}
