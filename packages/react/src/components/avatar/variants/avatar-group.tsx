import * as React from "react"

import { cn } from "@polyui/core/lib/utils"
import { Avatar, AvatarImage, AvatarFallback } from "../index"

interface AvatarGroupItem {
  src?: string
  fallback: string
  alt?: string
}

interface AvatarGroupProps {
  avatars: AvatarGroupItem[]
  max?: number
  size?: "sm" | "md" | "lg"
  className?: string
}

const sizeMap = {
  sm: "sm",
  md: "default",
  lg: "lg",
} as const

function AvatarGroup({ avatars, max = 4, size = "md", className }: AvatarGroupProps) {
  const visible = avatars.slice(0, max)
  const overflow = avatars.length - max

  const avatarSize = sizeMap[size]

  const overflowSizeClasses = {
    sm: "size-6 text-xs",
    md: "size-8 text-xs",
    lg: "size-10 text-sm",
  }

  return (
    <div data-slot="avatar-group" className={cn("flex -space-x-2", className)}>
      {visible.map((avatar, index) => (
        <Avatar key={index} size={avatarSize} className="ring-2 ring-background" title={avatar.alt ?? avatar.fallback}>
          {avatar.src && <AvatarImage src={avatar.src} alt={avatar.alt ?? avatar.fallback} />}
          <AvatarFallback>{avatar.fallback.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
      ))}

      {overflow > 0 && (
        <div
          aria-label={`${overflow} more`}
          className={cn(
            "relative flex shrink-0 items-center justify-center rounded-full bg-muted font-medium text-muted-foreground ring-2 ring-background",
            overflowSizeClasses[size]
          )}
        >
          +{overflow}
        </div>
      )}
    </div>
  )
}

export { AvatarGroup }
export type { AvatarGroupProps, AvatarGroupItem }
