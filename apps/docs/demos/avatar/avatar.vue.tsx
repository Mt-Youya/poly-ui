// @ts-nocheck — Vue TSX, docs display only
import { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@polyui/vue/avatar"
import { Badge } from "@polyui/vue/badge"
import { HomeIcon, CheckIcon, BadgeCheckIcon, PlusCircleIcon } from "lucide-vue-next"

export function AvatarSizes() {
  return (
    <div class="flex flex-wrap items-center gap-4">
      <Avatar size="sm">
        <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
        <AvatarFallback class="text-xs">HR</AvatarFallback>
      </Avatar>

      <Avatar>
        <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
        <AvatarFallback class="text-xs">HR</AvatarFallback>
      </Avatar>

      <Avatar size="lg">
        <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
        <AvatarFallback class="text-xs">HR</AvatarFallback>
      </Avatar>

      <Avatar class="size-12">
        <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
        <AvatarFallback>HR</AvatarFallback>
      </Avatar>
    </div>
  )
}

export function AvatarShapeStyle() {
  return (
    <div class="flex flex-wrap items-center gap-4">
      <Avatar class="rounded-sm after:rounded-sm">
        <AvatarImage
          src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
          alt="Hallie Richards"
          class="rounded-sm"
        />
        <AvatarFallback class="rounded-sm text-xs">HR</AvatarFallback>
      </Avatar>

      <Avatar class="ring-ring ring-2">
        <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
        <AvatarFallback class="text-xs">HR</AvatarFallback>
      </Avatar>

      <Avatar>
        <AvatarFallback class="text-xs">HR</AvatarFallback>
      </Avatar>

      <Avatar>
        <AvatarFallback class="bg-indigo-500/10 text-indigo-500">
          <HomeIcon class="size-4" />
        </AvatarFallback>
      </Avatar>
    </div>
  )
}

export function AvatarStatus() {
  return (
    <div class="flex flex-wrap items-center gap-6">
      <div class="relative w-fit">
        <Avatar>
          <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
          <AvatarFallback class="text-xs">HR</AvatarFallback>
        </Avatar>
        <span class="border-background bg-green-500 absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2">
          <span class="sr-only">Online</span>
        </span>
      </div>

      <div class="relative w-fit">
        <Avatar>
          <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
          <AvatarFallback class="text-xs">HR</AvatarFallback>
        </Avatar>
        <span class="border-background bg-destructive absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2">
          <span class="sr-only">Busy</span>
        </span>
      </div>

      <div class="relative w-fit">
        <Avatar class="rounded-sm after:rounded-sm">
          <AvatarImage
            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
            alt="Hallie Richards"
            class="rounded-sm"
          />
          <AvatarFallback class="rounded-sm text-xs">HR</AvatarFallback>
        </Avatar>
        <span class="border-background absolute -top-1.5 -right-1.5 size-3 rounded-full border-2 bg-amber-600 dark:bg-amber-400">
          <span class="sr-only">Away</span>
        </span>
      </div>

      <div class="relative w-fit">
        <Avatar class="size-10 ring-offset-background ring-2 ring-green-600 ring-offset-2 dark:ring-green-400">
          <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
          <AvatarFallback class="text-xs">HR</AvatarFallback>
        </Avatar>
        <span class="absolute -right-1.5 -bottom-1.5 inline-flex size-4 items-center justify-center rounded-full bg-green-600 dark:bg-green-400">
          <CheckIcon class="size-3 text-white" />
        </span>
      </div>

      <div class="relative w-fit">
        <Avatar class="size-10">
          <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
          <AvatarFallback class="text-xs">HR</AvatarFallback>
        </Avatar>
        <span class="absolute -top-1.5 -right-1.5">
          <span class="sr-only">Verified</span>
          <BadgeCheckIcon class="text-background size-5 fill-sky-500" />
        </span>
      </div>
    </div>
  )
}

export function AvatarActionsBadges() {
  return (
    <div class="flex flex-wrap items-center gap-6">
      <div class="relative w-fit">
        <Avatar class="size-10">
          <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
          <AvatarFallback class="text-xs">HR</AvatarFallback>
        </Avatar>
        <button class="focus-visible:ring-ring/50 absolute -right-1 -bottom-1 inline-flex cursor-pointer items-center justify-center rounded-full focus-visible:ring-[3px] focus-visible:outline-none">
          <PlusCircleIcon class="text-background size-5 fill-slate-400" />
          <span class="sr-only">Add</span>
        </button>
      </div>

      <div class="relative w-fit">
        <Avatar class="size-10 rounded-sm after:rounded-sm">
          <AvatarImage
            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
            alt="Hallie Richards"
            class="rounded-sm"
          />
          <AvatarFallback class="rounded-sm text-xs">HR</AvatarFallback>
        </Avatar>
        <Badge class="absolute -top-2.5 -right-2.5 h-5 min-w-5 bg-indigo-500 px-1 tabular-nums">8</Badge>
      </div>
    </div>
  )
}

export function AvatarGroups() {
  return (
    <div class="flex flex-col gap-4">
      <AvatarGroup>
        <Avatar>
          <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" alt="Olivia Sparks" />
          <AvatarFallback class="text-xs">OS</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png" alt="Howard Lloyd" />
          <AvatarFallback class="text-xs">HL</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
          <AvatarFallback class="text-xs">HR</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-16.png" alt="Jenny Wilson" />
          <AvatarFallback class="text-xs">JW</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+9</AvatarGroupCount>
      </AvatarGroup>

      <div class="flex -space-x-3">
        {[
          { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png", fallback: "OS", name: "Olivia Sparks" },
          { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png", fallback: "HL", name: "Howard Lloyd" },
          {
            src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
            fallback: "HR",
            name: "Hallie Richards",
          },
          { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-16.png", fallback: "JW", name: "Jenny Wilson" },
        ].map((avatar) => (
          <Avatar key={avatar.name} class="ring-background size-12 ring-2">
            <AvatarImage src={avatar.src} alt={avatar.name} />
            <AvatarFallback>{avatar.fallback}</AvatarFallback>
          </Avatar>
        ))}
      </div>

      <div class="bg-background flex items-center rounded-full border p-1 shadow-sm">
        <div class="flex -space-x-2">
          {[
            {
              src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
              fallback: "OS",
              name: "Olivia Sparks",
            },
            { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png", fallback: "HL", name: "Howard Lloyd" },
            {
              src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
              fallback: "HR",
              name: "Hallie Richards",
            },
            {
              src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-16.png",
              fallback: "JW",
              name: "Jenny Wilson",
            },
          ].map((avatar) => (
            <Avatar key={avatar.name} class="ring-background ring-2">
              <AvatarImage src={avatar.src} alt={avatar.name} />
              <AvatarFallback class="text-xs">{avatar.fallback}</AvatarFallback>
            </Avatar>
          ))}
        </div>
        <span class="text-muted-foreground flex items-center justify-center rounded-full bg-transparent px-2 text-xs shadow-none">
          +3
        </span>
      </div>

      <div class="bg-background flex flex-wrap items-center justify-center rounded-full border p-1 shadow-sm">
        <div class="flex -space-x-1">
          {[
            {
              src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
              fallback: "OS",
              name: "Olivia Sparks",
            },
            { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png", fallback: "HL", name: "Howard Lloyd" },
            {
              src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
              fallback: "HR",
              name: "Hallie Richards",
            },
            {
              src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-16.png",
              fallback: "JW",
              name: "Jenny Wilson",
            },
          ].map((avatar) => (
            <Avatar key={avatar.name} class="ring-background size-6 ring-2">
              <AvatarImage src={avatar.src} alt={avatar.name} />
              <AvatarFallback class="text-xs">{avatar.fallback}</AvatarFallback>
            </Avatar>
          ))}
        </div>
        <p class="text-muted-foreground px-2 text-xs">
          Loved by <strong class="text-foreground font-medium">10K+</strong> developers.
        </p>
      </div>
    </div>
  )
}
