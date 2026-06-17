// @ts-nocheck — Vue TSX, docs display only
import { Button } from "@polyui/vue/button"
import {
  DownloadIcon,
  HeartIcon,
  SkipBackIcon,
  PlayIcon,
  PauseIcon,
  SkipForwardIcon,
  TvIcon,
  CircleDotIcon,
  CameraIcon,
  UsersIcon,
  ZoomInIcon,
  ZoomOutIcon,
  MinusIcon,
  PlusIcon,
  ExternalLinkIcon,
  SquarePenIcon,
  CopyIcon,
  Trash2Icon,
  FlipHorizontalIcon,
  FlipVerticalIcon,
  ThumbsUpIcon,
  ThumbsDownIcon,
} from "lucide-vue-next"

export function ButtonGroupBasic() {
  return (
    <div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
      <Button variant="outline" class="rounded-none rounded-l-md shadow-none focus-visible:z-10">
        Cut
      </Button>
      <Button variant="outline" class="rounded-none shadow-none focus-visible:z-10">
        Copy
      </Button>
      <Button variant="outline" class="rounded-none rounded-r-md shadow-none focus-visible:z-10">
        Paste
      </Button>
    </div>
  )
}

export function ButtonGroupDownload() {
  return (
    <div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
      <Button variant="outline" class="rounded-none rounded-l-md shadow-none focus-visible:z-10">
        Download
      </Button>
      <span class="bg-background dark:border-input dark:bg-input/30 flex items-center rounded-r-md border px-3 text-sm font-medium">
        15k
      </span>
    </div>
  )
}

export function ButtonGroupLike() {
  return (
    <div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
      <Button variant="outline" class="rounded-none rounded-l-md shadow-none focus-visible:z-10">
        <HeartIcon />
        Like
      </Button>
      <span class="bg-background dark:border-input dark:bg-input/30 flex items-center rounded-r-md border px-3 text-sm font-medium">
        46
      </span>
    </div>
  )
}

export function ButtonGroupToolbar() {
  return (
    <div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
      <Button variant="outline" class="rounded-none rounded-l-md shadow-none focus-visible:z-10">
        Select
      </Button>
      <Button variant="outline" class="rounded-none shadow-none focus-visible:z-10">
        Shapes
      </Button>
      <Button variant="outline" class="rounded-none shadow-none focus-visible:z-10">
        Crop
      </Button>
      <Button variant="outline" class="rounded-none shadow-none focus-visible:z-10">
        Duplicate
      </Button>
      <Button variant="outline" class="rounded-none rounded-r-md shadow-none focus-visible:z-10">
        More
      </Button>
    </div>
  )
}

export function ButtonGroupRounded() {
  return (
    <div class="divide-primary-foreground/30 inline-flex w-fit divide-x rounded-full shadow-xs">
      <Button class="rounded-none rounded-l-full focus-visible:z-10">
        <SkipBackIcon />
        <span class="sr-only">Skip Back</span>
      </Button>
      <Button class="rounded-none focus-visible:z-10">
        <PlayIcon />
        <span class="sr-only">Play</span>
      </Button>
      <Button class="rounded-none focus-visible:z-10">
        <PauseIcon />
        <span class="sr-only">Pause</span>
      </Button>
      <Button class="rounded-none rounded-r-full focus-visible:z-10">
        <SkipForwardIcon />
        <span class="sr-only">Skip Forward</span>
      </Button>
    </div>
  )
}

export function ButtonGroupSocial() {
  return (
    <div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
      <Button
        variant="outline"
        class="rounded-none rounded-l-md shadow-none hover:!bg-[#9146ff]/10 focus-visible:z-10"
        as="a"
        href="#"
        target="_blank"
        rel="noopener noreferrer"
      >
        <TvIcon class="stroke-[#9146ff]" />
        <span class="sr-only">Twitch</span>
      </Button>
      <Button
        variant="outline"
        class="rounded-none shadow-none hover:!bg-[#EA4C89]/10 focus-visible:z-10"
        as="a"
        href="#"
        target="_blank"
        rel="noopener noreferrer"
      >
        <CircleDotIcon class="stroke-[#EA4C89]" />
        <span class="sr-only">Dribbble</span>
      </Button>
      <Button
        variant="outline"
        class="rounded-none shadow-none hover:!bg-[#fb169a]/10 focus-visible:z-10"
        as="a"
        href="#"
        target="_blank"
        rel="noopener noreferrer"
      >
        <CameraIcon class="stroke-[#fb169a]" />
        <span class="sr-only">Instagram</span>
      </Button>
      <Button
        variant="outline"
        class="rounded-none rounded-r-md shadow-none hover:!bg-[#0866ff]/10 focus-visible:z-10"
        as="a"
        href="#"
        target="_blank"
        rel="noopener noreferrer"
      >
        <UsersIcon class="stroke-[#0866ff]" />
        <span class="sr-only">Facebook</span>
      </Button>
    </div>
  )
}

export function ButtonGroupZoom() {
  return (
    <div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
      <Button variant="outline" size="icon" class="rounded-none rounded-l-md shadow-none focus-visible:z-10">
        <ZoomOutIcon />
        <span class="sr-only">Zoom out</span>
      </Button>
      <span class="bg-background dark:border-input dark:bg-input/30 flex items-center border px-3 text-sm font-medium">
        95%
      </span>
      <Button variant="outline" size="icon" class="rounded-none rounded-r-md shadow-none focus-visible:z-10">
        <ZoomInIcon />
        <span class="sr-only">Zoom in</span>
      </Button>
    </div>
  )
}

export function ButtonGroupNumber() {
  return (
    <div class="divide-primary-foreground/30 inline-flex w-fit divide-x rounded-md shadow-xs">
      <Button size="icon" class="rounded-none rounded-l-full focus-visible:z-10">
        <MinusIcon />
        <span class="sr-only">Minus</span>
      </Button>
      <span class="bg-primary text-primary-foreground inline-flex items-center px-3 py-2 text-sm font-medium">
        216px
      </span>
      <Button size="icon" class="rounded-none rounded-r-full focus-visible:z-10">
        <PlusIcon />
        <span class="sr-only">Plus</span>
      </Button>
    </div>
  )
}

export function ButtonGroupPreview() {
  return (
    <div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
      <Button variant="outline" class="rounded-none rounded-l-md shadow-none focus-visible:z-10" as="a" href="#">
        Live preview
      </Button>
      <Button
        variant="outline"
        size="icon"
        class="rounded-none rounded-r-md shadow-none focus-visible:z-10"
        as="a"
        href="#"
        target="_blank"
        rel="noopener noreferrer"
      >
        <ExternalLinkIcon />
        <span class="sr-only">External link</span>
      </Button>
    </div>
  )
}

export function ButtonGroupActions() {
  return (
    <div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
      <Button variant="outline" class="rounded-none rounded-l-md shadow-none focus-visible:z-10">
        Edit
      </Button>
      <Button variant="outline" class="rounded-none shadow-none focus-visible:z-10">
        Duplicate
      </Button>
      <Button variant="outline" class="rounded-none rounded-r-md shadow-none focus-visible:z-10">
        Delete
      </Button>
    </div>
  )
}

export function ButtonGroupFlip() {
  return (
    <div class="divide-primary-foreground/30 inline-flex w-fit divide-x rounded-md shadow-xs">
      <Button size="icon" class="rounded-none rounded-l-md focus-visible:z-10">
        <FlipHorizontalIcon />
        <span class="sr-only">Flip Horizontal</span>
      </Button>
      <Button size="icon" class="rounded-none rounded-r-md focus-visible:z-10">
        <FlipVerticalIcon />
        <span class="sr-only">Flip Vertical</span>
      </Button>
    </div>
  )
}

export function ButtonGroupDropdownMerge() {
  return (
    <div class="divide-primary-foreground/30 inline-flex w-fit divide-x rounded-md shadow-xs">
      <Button class="rounded-none rounded-l-md focus-visible:z-10">Merge pull request</Button>
      <Button size="icon" class="rounded-none rounded-r-md focus-visible:z-10">
        <span class="sr-only">Select option</span>▾
      </Button>
    </div>
  )
}

export function ButtonGroupGhostNav() {
  return (
    <div class="inline-flex w-fit rounded-md">
      <Button variant="ghost" class="rounded-none rounded-l-md focus-visible:z-10">
        Settings
      </Button>
      <Button variant="ghost" class="rounded-none focus-visible:z-10">
        Dashboard
      </Button>
      <Button variant="ghost" class="rounded-none rounded-r-md focus-visible:z-10">
        Analytics
      </Button>
    </div>
  )
}

export function ButtonGroupMailActions() {
  return (
    <div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
      <Button variant="outline" class="rounded-none rounded-l-md shadow-none focus-visible:z-10">
        Inbox
      </Button>
      <Button variant="outline" class="rounded-none shadow-none focus-visible:z-10">
        Archived
      </Button>
      <Button variant="outline" class="rounded-none rounded-r-md shadow-none focus-visible:z-10">
        Sent
      </Button>
    </div>
  )
}

export function ButtonGroupReveal() {
  return (
    <div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
      <Button
        variant="outline"
        class="group w-20 justify-start gap-3 overflow-hidden rounded-none rounded-l-md shadow-none transition-all duration-200 not-hover:w-10 hover:bg-sky-500/10 hover:text-sky-500 focus-visible:z-10 dark:hover:bg-sky-400/10 dark:hover:text-sky-400"
      >
        <ThumbsUpIcon />
        Like
      </Button>
      <Button
        variant="outline"
        class="hover:bg-destructive/10! group hover:text-destructive w-24.5 justify-end gap-3 overflow-hidden rounded-none rounded-r-md shadow-none transition-all duration-200 not-hover:w-10 focus-visible:z-10"
      >
        Dislike
        <ThumbsDownIcon />
      </Button>
    </div>
  )
}

export function ButtonGroupPrevNext() {
  return (
    <div class="divide-primary-foreground/30 inline-flex w-fit divide-x rounded-md shadow-xs">
      <Button class="rounded-none rounded-l-md focus-visible:z-10">Previous</Button>
      <Button class="rounded-none rounded-r-md focus-visible:z-10">Next</Button>
    </div>
  )
}

export function ButtonGroupShine() {
  const shineClass =
    "relative overflow-hidden rounded-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.35)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:transition-[background-position_0s_ease] before:duration-1000 hover:before:bg-[position:-100%_0,0_0] focus-visible:z-10 dark:before:bg-[linear-gradient(45deg,transparent_25%,rgba(0,0,0,0.2)_50%,transparent_75%,transparent_100%)]"

  return (
    <div class="divide-primary-foreground/30 inline-flex w-fit divide-x rounded-md shadow-xs">
      <Button class={`${shineClass} rounded-l-md`}>Upload</Button>
      <Button class={shineClass}>Download</Button>
      <Button class={`${shineClass} rounded-r-md`}>Share</Button>
    </div>
  )
}
