// @ts-nocheck
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@polyui/vue/tooltip"
import { Avatar, AvatarImage, AvatarFallback } from "@polyui/vue/avatar"
import { Badge } from "@polyui/vue/badge"
import { InfoIcon } from "lucide-vue-next"

export function TooltipDefault() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger as-child>
          <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
            Hover me
          </button>
        </TooltipTrigger>
        <TooltipContent>
          <p>This is a tooltip</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function TooltipError() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger as-child>
          <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
            Error tooltip
          </button>
        </TooltipTrigger>
        <TooltipContent class="bg-destructive [&_svg]:bg-destructive [&_svg]:fill-destructive text-white">
          <p>Something went wrong</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function TooltipWithIcon() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger as-child>
          <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
            With icon
          </button>
        </TooltipTrigger>
        <TooltipContent class="max-w-64 text-pretty">
          <div class="flex items-center gap-1.5">
            <InfoIcon class="size-4" />
            <p>Helpful information with an icon</p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function TooltipRichContent() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger as-child>
          <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
            Rich content
          </button>
        </TooltipTrigger>
        <TooltipContent class="max-w-64 py-3 text-pretty">
          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <InfoIcon class="size-4" />
              <p class="text-sm font-medium">Rich Tooltip Title</p>
            </div>
            <p class="text-background/80">Additional details and context can go here.</p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function TooltipDirections() {
  const sides = ["left", "top", "bottom", "right"] as const
  return (
    <TooltipProvider>
      <div class="flex flex-wrap gap-2">
        {sides.map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger as-child>
              <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
                {side.charAt(0).toUpperCase() + side.slice(1)}
              </button>
            </TooltipTrigger>
            <TooltipContent side={side}>Tooltip on {side}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}

export function TooltipRounded() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger as-child>
          <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
            Rounded tooltip
          </button>
        </TooltipTrigger>
        <TooltipContent class="rounded-full">
          <p>Rounded tooltip style</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function TooltipWithAvatar() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger as-child>
          <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
            With avatar
          </button>
        </TooltipTrigger>
        <TooltipContent>
          <div class="flex items-center gap-1.5">
            <Avatar class="size-5">
              <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" />
              <AvatarFallback class="text-xs">HR</AvatarFallback>
            </Avatar>
            <p class="font-medium">Hannah Rose</p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function TooltipWithBadge() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger as-child>
          <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
            With badge
          </button>
        </TooltipTrigger>
        <TooltipContent>
          <div class="flex items-center gap-2">
            <p>Status</p>
            <Badge variant="secondary" class="px-1.5 py-px">
              New
            </Badge>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
