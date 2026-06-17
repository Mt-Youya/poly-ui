/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const ButtonGroupBasic = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
</script>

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
</div>`

export const ButtonGroupDownload = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
</script>

<div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
  <Button variant="outline" class="rounded-none rounded-l-md shadow-none focus-visible:z-10">
    Download
  </Button>
  <span class="bg-background dark:border-input dark:bg-input/30 flex items-center rounded-r-md border px-3 text-sm font-medium">
    15k
  </span>
</div>`

export const ButtonGroupLike = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
  import { Heart } from "lucide-svelte"

  let liked = $state(true)
</script>

<div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
  <Button
    variant="outline"
    class="rounded-none rounded-l-md shadow-none focus-visible:z-10"
    onclick={() => (liked = !liked)}
  >
    <Heart class={liked ? "fill-destructive stroke-destructive" : ""} />
    Like
  </Button>
  <span class="bg-background dark:border-input dark:bg-input/30 flex items-center rounded-r-md border px-3 text-sm font-medium">
    {liked ? 46 : 45}
  </span>
</div>`

export const ButtonGroupToolbar = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
</script>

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
</div>`

export const ButtonGroupRounded = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
  import { SkipBack, Play, Pause, SkipForward } from "lucide-svelte"
</script>

<div class="divide-primary-foreground/30 inline-flex w-fit divide-x rounded-full shadow-xs">
  <Button class="rounded-none rounded-l-full focus-visible:z-10">
    <SkipBack />
    <span class="sr-only">Skip Back</span>
  </Button>
  <Button class="rounded-none focus-visible:z-10">
    <Play />
    <span class="sr-only">Play</span>
  </Button>
  <Button class="rounded-none focus-visible:z-10">
    <Pause />
    <span class="sr-only">Pause</span>
  </Button>
  <Button class="rounded-none rounded-r-full focus-visible:z-10">
    <SkipForward />
    <span class="sr-only">Skip Forward</span>
  </Button>
</div>`

export const ButtonGroupSocial = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
  import { Tv, CircleDot, Camera, Users } from "lucide-svelte"
</script>

<div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
  <Button
    variant="outline"
    class="rounded-none rounded-l-md shadow-none hover:!bg-[#9146ff]/10 focus-visible:z-10"
    href="#"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Tv class="stroke-[#9146ff]" />
    <span class="sr-only">Twitch</span>
  </Button>
  <Button
    variant="outline"
    class="rounded-none shadow-none hover:!bg-[#EA4C89]/10 focus-visible:z-10"
    href="#"
    target="_blank"
    rel="noopener noreferrer"
  >
    <CircleDot class="stroke-[#EA4C89]" />
    <span class="sr-only">Dribbble</span>
  </Button>
  <Button
    variant="outline"
    class="rounded-none shadow-none hover:!bg-[#fb169a]/10 focus-visible:z-10"
    href="#"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Camera class="stroke-[#fb169a]" />
    <span class="sr-only">Instagram</span>
  </Button>
  <Button
    variant="outline"
    class="rounded-none rounded-r-md shadow-none hover:!bg-[#0866ff]/10 focus-visible:z-10"
    href="#"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Users class="stroke-[#0866ff]" />
    <span class="sr-only">Facebook</span>
  </Button>
</div>`

export const ButtonGroupZoom = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
  import { ZoomOut, ZoomIn } from "lucide-svelte"

  let zoom = $state(95)
</script>

<div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
  <Button
    variant="outline"
    size="icon"
    class="rounded-none rounded-l-md shadow-none focus-visible:z-10"
    onclick={() => (zoom = Math.max(0, zoom - 5))}
    disabled={zoom === 0}
  >
    <ZoomOut />
    <span class="sr-only">Zoom out</span>
  </Button>
  <span class="bg-background dark:border-input dark:bg-input/30 flex items-center border px-3 text-sm font-medium">
    {zoom}%
  </span>
  <Button
    variant="outline"
    size="icon"
    class="rounded-none rounded-r-md shadow-none focus-visible:z-10"
    onclick={() => (zoom = Math.min(100, zoom + 5))}
    disabled={zoom === 100}
  >
    <ZoomIn />
    <span class="sr-only">Zoom in</span>
  </Button>
</div>`

export const ButtonGroupNumber = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
  import { Minus, Plus } from "lucide-svelte"

  let value = $state(216)
</script>

<div class="divide-primary-foreground/30 inline-flex w-fit divide-x rounded-md shadow-xs">
  <Button size="icon" class="rounded-none rounded-l-full focus-visible:z-10" onclick={() => (value -= 1)}>
    <Minus />
    <span class="sr-only">Minus</span>
  </Button>
  <span class="bg-primary text-primary-foreground inline-flex items-center px-3 py-2 text-sm font-medium">
    {value}px
  </span>
  <Button size="icon" class="rounded-none rounded-r-full focus-visible:z-10" onclick={() => (value += 1)}>
    <Plus />
    <span class="sr-only">Plus</span>
  </Button>
</div>`

export const ButtonGroupPreview = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
  import { ExternalLink } from "lucide-svelte"
</script>

<div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
  <Button variant="outline" class="rounded-none rounded-l-md shadow-none focus-visible:z-10" href="#">
    Live preview
  </Button>
  <Button
    variant="outline"
    size="icon"
    class="rounded-none rounded-r-md shadow-none focus-visible:z-10"
    href="#"
    target="_blank"
    rel="noopener noreferrer"
  >
    <ExternalLink />
    <span class="sr-only">External link</span>
  </Button>
</div>`

export const ButtonGroupActions = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
</script>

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
</div>`

export const ButtonGroupFlip = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
  import { FlipHorizontal, FlipVertical } from "lucide-svelte"
</script>

<div class="divide-primary-foreground/30 inline-flex w-fit divide-x rounded-md shadow-xs">
  <Button size="icon" class="rounded-none rounded-l-md focus-visible:z-10">
    <FlipHorizontal />
    <span class="sr-only">Flip Horizontal</span>
  </Button>
  <Button size="icon" class="rounded-none rounded-r-md focus-visible:z-10">
    <FlipVertical />
    <span class="sr-only">Flip Vertical</span>
  </Button>
</div>`

export const ButtonGroupDropdownMerge = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
</script>

<div class="divide-primary-foreground/30 inline-flex w-fit divide-x rounded-md shadow-xs">
  <Button class="rounded-none rounded-l-md focus-visible:z-10">
    Merge pull request
  </Button>
  <Button size="icon" class="rounded-none rounded-r-md focus-visible:z-10">
    <span class="sr-only">Select option</span>
    ▾
  </Button>
</div>`

export const ButtonGroupGhostNav = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
</script>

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
</div>`

export const ButtonGroupMailActions = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
</script>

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
</div>`

export const ButtonGroupReveal = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
  import { ThumbsUp, ThumbsDown } from "lucide-svelte"
</script>

<div class="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
  <Button
    variant="outline"
    class="group w-20 justify-start gap-3 overflow-hidden rounded-none rounded-l-md shadow-none transition-all duration-200 not-hover:w-10 hover:bg-sky-500/10 hover:text-sky-500 focus-visible:z-10 dark:hover:bg-sky-400/10 dark:hover:text-sky-400"
  >
    <ThumbsUp />
    Like
  </Button>
  <Button
    variant="outline"
    class="hover:bg-destructive/10! group hover:text-destructive w-24.5 justify-end gap-3 overflow-hidden rounded-none rounded-r-md shadow-none transition-all duration-200 not-hover:w-10 focus-visible:z-10"
  >
    Dislike
    <ThumbsDown />
  </Button>
</div>`

export const ButtonGroupPrevNext = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
</script>

<div class="divide-primary-foreground/30 inline-flex w-fit divide-x rounded-md shadow-xs">
  <Button class="rounded-none rounded-l-md focus-visible:z-10">
    Previous
  </Button>
  <Button class="rounded-none rounded-r-md focus-visible:z-10">
    Next
  </Button>
</div>`

export const ButtonGroupShine = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"

  const shineClass =
    "relative overflow-hidden rounded-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.35)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:transition-[background-position_0s_ease] before:duration-1000 hover:before:bg-[position:-100%_0,0_0] focus-visible:z-10 dark:before:bg-[linear-gradient(45deg,transparent_25%,rgba(0,0,0,0.2)_50%,transparent_75%,transparent_100%)]"
</script>

<div class="divide-primary-foreground/30 inline-flex w-fit divide-x rounded-md shadow-xs">
  <Button class={\`\${shineClass} rounded-l-md\`}>Upload</Button>
  <Button class={shineClass}>Download</Button>
  <Button class={\`\${shineClass} rounded-r-md\`}>Share</Button>
</div>`
