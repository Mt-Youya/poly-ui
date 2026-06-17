import * as React from "react"

import { cn } from "@polyui/core/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "../index"

interface MediaCardProps {
  src: string
  alt: string
  title: string
  description?: string
  footer?: React.ReactNode
  aspectRatio?: string
  className?: string
}

function MediaCard({ src, alt, title, description, footer, aspectRatio = "16/9", className }: MediaCardProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <div className="w-full overflow-hidden bg-muted" style={{ aspectRatio }}>
        <img src={src} alt={alt} className="size-full object-cover transition-transform duration-300 hover:scale-105" />
      </div>

      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>}
      </CardHeader>

      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  )
}

export { MediaCard }
export type { MediaCardProps }
