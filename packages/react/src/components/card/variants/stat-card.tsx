import * as React from "react"

import { cn } from "@polyui/core/lib/utils"
import { Card, CardContent } from "../index"

interface StatCardProps {
  label: string
  value: string | number
  change?: number
  icon?: React.ReactNode
  className?: string
}

function StatCard({ label, value, change, icon, className }: StatCardProps) {
  const isPositive = change !== undefined && change > 0
  const isNegative = change !== undefined && change < 0

  return (
    <Card className={cn("relative", className)}>
      <CardContent className="flex flex-col gap-3 pt-4 pb-4">
        {icon && (
          <div className="absolute top-4 right-4 flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground [&_svg]:size-4">
            {icon}
          </div>
        )}

        <p className="text-sm text-muted-foreground">{label}</p>

        <p className="text-2xl font-semibold tracking-tight text-foreground">{value}</p>

        {change !== undefined && (
          <div
            className={cn(
              "inline-flex w-fit items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium",
              isPositive && "bg-green-500/10 text-green-600 dark:text-green-400",
              isNegative && "bg-red-500/10 text-red-600 dark:text-red-400",
              !isPositive && !isNegative && "bg-muted text-muted-foreground"
            )}
          >
            {isPositive && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="size-3"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M8 2a.75.75 0 0 1 .75.75v8.69l1.97-1.97a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 10.53a.75.75 0 1 1 1.06-1.06l1.97 1.97V2.75A.75.75 0 0 1 8 2Z"
                  clipRule="evenodd"
                  transform="rotate(180 8 8)"
                />
              </svg>
            )}
            {isNegative && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="size-3"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M8 2a.75.75 0 0 1 .75.75v8.69l1.97-1.97a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 10.53a.75.75 0 1 1 1.06-1.06l1.97 1.97V2.75A.75.75 0 0 1 8 2Z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            <span>
              {isPositive && "+"}
              {change}%
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export { StatCard }
export type { StatCardProps }
