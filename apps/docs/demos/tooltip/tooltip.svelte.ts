/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const TooltipDefault = `<script lang="ts">
  import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@polyui/svelte/tooltip"
</script>

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
        Hover me
      </button>
    </TooltipTrigger>
    <TooltipContent>
      <p>This is a tooltip</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`

export const TooltipError = `<script lang="ts">
  import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@polyui/svelte/tooltip"
</script>

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
        Error tooltip
      </button>
    </TooltipTrigger>
    <TooltipContent class="bg-destructive text-white">
      <p>Something went wrong</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`

export const TooltipWithIcon = `<script lang="ts">
  import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@polyui/svelte/tooltip"
</script>

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
        With icon
      </button>
    </TooltipTrigger>
    <TooltipContent class="max-w-64 text-pretty">
      <div class="flex items-center gap-1.5">
        <span class="size-4">ℹ</span>
        <p>Helpful information with an icon</p>
      </div>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`

export const TooltipRichContent = `<script lang="ts">
  import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@polyui/svelte/tooltip"
</script>

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
        Rich content
      </button>
    </TooltipTrigger>
    <TooltipContent class="max-w-64 py-3 text-pretty">
      <div class="space-y-1">
        <div class="flex items-center gap-2">
          <span class="size-4">ℹ</span>
          <p class="text-sm font-medium">Rich Tooltip Title</p>
        </div>
        <p class="text-background/80">Additional details and context can go here.</p>
      </div>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`

export const TooltipDirections = `<script lang="ts">
  import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@polyui/svelte/tooltip"

  const sides = ["left", "top", "bottom", "right"] as const
</script>

<TooltipProvider>
  <div class="flex flex-wrap gap-2">
    {#each sides as side}
      <Tooltip>
        <TooltipTrigger asChild>
          <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
            {side.charAt(0).toUpperCase() + side.slice(1)}
          </button>
        </TooltipTrigger>
        <TooltipContent {side}>Tooltip on {side}</TooltipContent>
      </Tooltip>
    {/each}
  </div>
</TooltipProvider>`

export const TooltipRounded = `<script lang="ts">
  import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@polyui/svelte/tooltip"
</script>

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
        Rounded tooltip
      </button>
    </TooltipTrigger>
    <TooltipContent class="rounded-full">
      <p>Rounded tooltip style</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`

export const TooltipWithAvatar = `<script lang="ts">
  import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@polyui/svelte/tooltip"
  import { Avatar, AvatarImage, AvatarFallback } from "@polyui/svelte/avatar"
</script>

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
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
</TooltipProvider>`

export const TooltipWithBadge = `<script lang="ts">
  import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@polyui/svelte/tooltip"
  import { Badge } from "@polyui/svelte/badge"
</script>

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <button class="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
        With badge
      </button>
    </TooltipTrigger>
    <TooltipContent>
      <div class="flex items-center gap-2">
        <p>Status</p>
        <Badge variant="secondary" class="px-1.5 py-px">New</Badge>
      </div>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`
