// @ts-nocheck — Vue TSX, docs display only

import { HoverCard, HoverCardTrigger, HoverCardContent } from "@polyui/vue/hover-card"
import { Button } from "@polyui/vue/button"

export function HoverCardPreview() {
  return (
    <HoverCard>
      <HoverCardTrigger as-child>
        <Button variant="link">@polyui</Button>
      </HoverCardTrigger>
      <HoverCardContent class="w-72">
        <div class="space-y-2">
          <div class="flex items-center gap-3">
            <div class="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
              P
            </div>
            <div>
              <p class="text-sm font-semibold">PolyUI</p>
              <p class="text-xs text-muted-foreground">@polyui</p>
            </div>
          </div>
          <p class="text-sm text-muted-foreground">
            A beautifully designed, accessible component library for building modern UIs.
          </p>
          <p class="text-xs text-muted-foreground">Joined January 2024</p>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
