// @ts-nocheck — Vue TSX, docs display only
import { Badge } from "@polyui/vue/badge"
import { Avatar, AvatarImage, AvatarFallback } from "@polyui/vue/avatar"
import { StarIcon, ArrowRightIcon, CheckCircleIcon, BanIcon, ShoppingCartIcon } from "lucide-vue-next"

export function BadgeVariants() {
  return (
    <div class="flex flex-wrap gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  )
}

export function BadgeSizes() {
  return (
    <div class="flex flex-wrap items-center gap-2">
      <Badge class="px-1.5 py-px">Small</Badge>
      <Badge>Default</Badge>
      <Badge class="px-3 py-1">Large</Badge>
      <Badge class="h-5 min-w-5 px-1 tabular-nums">8</Badge>
    </div>
  )
}

export function BadgeShape() {
  return (
    <div class="flex flex-wrap items-center gap-2">
      <Badge class="rounded-sm">Rounded</Badge>
      <span class="inline-flex w-fit shrink-0 items-center justify-center gap-1 px-2 py-0.5 text-xs font-medium whitespace-nowrap">
        <span class="bg-primary size-2 rounded-full" aria-hidden="true" />
        Dot Badge
      </span>
    </div>
  )
}

export function BadgeCustomColors() {
  return (
    <div class="flex flex-wrap items-center gap-2">
      <Badge class="border-transparent bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300">
        Success
      </Badge>
      <Badge class="border-transparent bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
        Warning
      </Badge>
      <Badge class="border-transparent bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">Info</Badge>
      <Badge class="border-transparent bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
        Beta
      </Badge>
    </div>
  )
}

export function BadgeGradient() {
  return (
    <div class="flex flex-wrap items-center gap-2">
      <Badge class="rounded-sm border-transparent bg-gradient-to-r from-indigo-500 to-pink-500 text-white">
        Gradient
      </Badge>
      <div class="flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 p-0.5">
        <Badge class="bg-background text-foreground border-none">Gradient Outline</Badge>
      </div>
    </div>
  )
}

export function BadgeWithIcons() {
  return (
    <div class="flex flex-wrap items-center gap-2">
      <Badge>
        <StarIcon class="size-3" />
        With Icon
      </Badge>
      <Badge render={<a href="#" />}>
        Link <ArrowRightIcon class="size-3" />
      </Badge>
      <Badge variant="secondary" class="rounded-sm gap-1">
        <CheckCircleIcon class="size-3 text-green-600 dark:text-green-400" />
        Selected
      </Badge>
      <Badge variant="outline" class="text-destructive border-destructive rounded-sm">
        <BanIcon class="size-3" />
        Failed
      </Badge>
      <Badge
        variant="outline"
        class="rounded-sm border-green-600 text-green-600 dark:border-green-400 dark:text-green-400"
      >
        <CheckCircleIcon class="size-3" />
        Successful
      </Badge>
    </div>
  )
}

export function BadgeWithAvatar() {
  return (
    <div class="flex flex-wrap items-center gap-4">
      <Badge variant="outline" class="p-1 pr-2">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
          alt="Hallie Richards"
          class="size-6 rounded-full"
        />
        Avatar
      </Badge>
      <div class="relative w-fit">
        <Avatar class="size-9 rounded-sm">
          <AvatarFallback class="rounded-sm">
            <ShoppingCartIcon class="size-5" />
          </AvatarFallback>
        </Avatar>
        <Badge class="absolute -top-2.5 -right-2.5 h-5 min-w-5 px-1 tabular-nums">8</Badge>
      </div>
      <div class="relative w-fit">
        <Avatar class="size-10">
          <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
          <AvatarFallback>HR</AvatarFallback>
        </Avatar>
        <span class="border-background absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 bg-green-600 dark:bg-green-400">
          <span class="sr-only">Online</span>
        </span>
      </div>
    </div>
  )
}
