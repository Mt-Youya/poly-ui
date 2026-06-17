import * as React from "react"
import { cn } from "@polyui/core/lib/utils"

export type Status = "online" | "offline" | "away" | "busy"

const statusConfig: Record<Status, { label: string; color: string }> = {
  online: { label: "Online", color: "bg-[oklch(0.72_0.18_145)]" },
  offline: { label: "Offline", color: "bg-[oklch(0.52_0.01_220)]" },
  away: { label: "Away", color: "bg-[oklch(0.78_0.18_75)]" },
  busy: { label: "Busy", color: "bg-[oklch(0.58_0.22_22)]" },
}

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: Status
  showLabel?: boolean
}

/**
 * StatusBadge — presence indicator dot with optional label.
 *
 * @example
 * <StatusBadge status="online" />
 * <StatusBadge status="away" showLabel />
 */
export function StatusBadge({ status, showLabel = false, className, ...props }: StatusBadgeProps) {
  const { label, color } = statusConfig[status]

  return (
    <span role="status" aria-label={label} className={cn("inline-flex items-center gap-1.5", className)} {...props}>
      <span className={cn("size-2 rounded-full shrink-0", color)} />
      {showLabel && <span className="font-body text-xs text-foreground-muted">{label}</span>}
    </span>
  )
}
