export const PopoverBasic = `<script lang="ts">
  import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverHeader,
    PopoverTitle,
    PopoverDescription,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
</script>

<div class="flex flex-wrap gap-3">
  <Popover>
    <PopoverTrigger asChild>
      <Button variant="outline">Open Popover</Button>
    </PopoverTrigger>
    <PopoverContent>
      <PopoverHeader>
        <PopoverTitle>Dimensions</PopoverTitle>
        <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
      </PopoverHeader>
      <div class="grid gap-2 text-sm">
        <div class="flex items-center justify-between gap-4">
          <span class="text-muted-foreground">Width</span>
          <span class="font-medium">100%</span>
        </div>
        <div class="flex items-center justify-between gap-4">
          <span class="text-muted-foreground">Height</span>
          <span class="font-medium">auto</span>
        </div>
        <div class="flex items-center justify-between gap-4">
          <span class="text-muted-foreground">Max width</span>
          <span class="font-medium">1280px</span>
        </div>
      </div>
    </PopoverContent>
  </Popover>
</div>`

export const PopoverPositioning = `<script lang="ts">
  import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverHeader,
    PopoverTitle,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"

  const sides = ["top", "right", "bottom", "left"] as const
</script>

<div class="flex flex-wrap gap-3">
  {#each sides as side}
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">{side}</Button>
      </PopoverTrigger>
      <PopoverContent {side}>
        <PopoverHeader>
          <PopoverTitle>Side: {side}</PopoverTitle>
        </PopoverHeader>
        <p class="text-sm text-muted-foreground">
          This popover appears on the {side} side.
        </p>
      </PopoverContent>
    </Popover>
  {/each}
</div>`

export const PopoverAlignment = `<script lang="ts">
  import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverHeader,
    PopoverTitle,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"

  const aligns = ["start", "center", "end"] as const
</script>

<div class="flex flex-wrap gap-3">
  {#each aligns as align}
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">align: {align}</Button>
      </PopoverTrigger>
      <PopoverContent {align}>
        <PopoverHeader>
          <PopoverTitle>Align: {align}</PopoverTitle>
        </PopoverHeader>
        <p class="text-sm text-muted-foreground">
          Aligned to the {align} of the trigger.
        </p>
      </PopoverContent>
    </Popover>
  {/each}
</div>`

export const PopoverWithForm = `<script lang="ts">
  import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverHeader,
    PopoverTitle,
    PopoverDescription,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="flex flex-wrap gap-3">
  <Popover>
    <PopoverTrigger asChild>
      <Button variant="outline">Edit Settings</Button>
    </PopoverTrigger>
    <PopoverContent>
      <PopoverHeader>
        <PopoverTitle>Edit Settings</PopoverTitle>
        <PopoverDescription>Update your display preferences.</PopoverDescription>
      </PopoverHeader>
      <div class="flex flex-col gap-3">
        <div class="flex flex-col gap-1.5">
          <Label for="pop-name">Display name</Label>
          <Input id="pop-name" placeholder="Sarah Chen" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label for="pop-username">Username</Label>
          <Input id="pop-username" placeholder="@sarah" />
        </div>
        <Button size="sm" class="w-full">Save changes</Button>
      </div>
    </PopoverContent>
  </Popover>
</div>`

export const PopoverCustomWidth = `<script lang="ts">
  import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverHeader,
    PopoverTitle,
    PopoverDescription,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
</script>

<div class="flex flex-wrap gap-3">
  <Popover>
    <PopoverTrigger asChild>
      <Button variant="outline">Narrow</Button>
    </PopoverTrigger>
    <PopoverContent class="w-48">
      <PopoverHeader>
        <PopoverTitle>Narrow</PopoverTitle>
      </PopoverHeader>
      <p class="text-sm text-muted-foreground">A narrower popover panel.</p>
    </PopoverContent>
  </Popover>

  <Popover>
    <PopoverTrigger asChild>
      <Button variant="outline">Wide</Button>
    </PopoverTrigger>
    <PopoverContent class="w-96">
      <PopoverHeader>
        <PopoverTitle>Wide popover</PopoverTitle>
        <PopoverDescription>This popover has a wider content area for more content.</PopoverDescription>
      </PopoverHeader>
      <p class="text-sm text-muted-foreground">
        Extra space for richer content, like a mini dashboard or a list of items.
      </p>
    </PopoverContent>
  </Popover>
</div>`

export const PopoverDownloadProgress = `<script lang="ts">
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
  import { Progress } from "@polyui/svelte/progress"
  import { DownloadIcon } from "lucide-svelte"

  let isPaused = false
  let isCanceled = false
  let value = 0
  let open = false
  let hasStarted = false
  let timer: ReturnType<typeof setInterval> | null = null

  $: if (open && !hasStarted && !isCanceled) hasStarted = true

  $: {
    if (timer) clearInterval(timer)
    if (hasStarted && !isPaused && !isCanceled) {
      timer = setInterval(() => {
        if (value < 100) {
          value = Math.min(100, value + Math.floor(Math.random() * 10) + 1)
        } else {
          clearInterval(timer!)
        }
      }, 500)
    }
  }

  $: text = isCanceled
    ? "Download Canceled"
    : isPaused
      ? "Download Paused"
      : value === 100
        ? "Download Complete"
        : "Downloading File"
</script>

<Popover bind:open>
  <PopoverTrigger asChild>
    <Button variant="outline" size="icon">
      <DownloadIcon />
      <span class="sr-only">Download File</span>
    </Button>
  </PopoverTrigger>
  <PopoverContent class="w-80">
    <div class="grid gap-4">
      <div class="flex items-center gap-2">
        <div class="relative flex size-6 items-center justify-center">
          <span class="border-primary absolute inset-0 rounded-full border border-dashed" />
          <DownloadIcon class="z-1 size-3" />
        </div>
        <span class="flex-1 text-sm font-medium">{text}</span>
        {#if !isCanceled}
          <span class="text-sm font-semibold">{value}%</span>
        {/if}
      </div>
      <Progress {value} class="w-full" />
      <div class="grid grid-cols-2 gap-2">
        <Button
          size="sm"
          disabled={value === 100 || isCanceled}
          on:click={() => (isPaused = !isPaused)}
        >
          {isPaused ? "Resume" : "Pause"}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          on:click={() => {
            if (value < 100) {
              value = 0
              isCanceled = true
              hasStarted = false
            }
            open = false
          }}
        >
          Cancel
        </Button>
      </div>
    </div>
  </PopoverContent>
</Popover>`

export const PopoverDeleteConfirm = `<script lang="ts">
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
  import { FileWarningIcon } from "lucide-svelte"
</script>

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline" size="icon">
      <FileWarningIcon />
      <span class="sr-only">Delete File</span>
    </Button>
  </PopoverTrigger>
  <PopoverContent class="w-80">
    <div class="flex flex-col items-center gap-4">
      <div class="flex aspect-square size-12 items-center justify-center rounded-full bg-red-500/10">
        <FileWarningIcon class="text-destructive size-6" />
      </div>
      <div class="space-y-2 text-center">
        <div class="font-semibold text-balance">Are you sure you want to delete this file?</div>
        <p class="text-muted-foreground text-sm">
          Deleting this file can affect your project and other files connection so keep in mind before making
          decision
        </p>
      </div>
      <div class="grid w-full grid-cols-2 gap-2">
        <Button variant="secondary" size="sm">Cancel</Button>
        <Button variant="destructive" size="sm">Delete File</Button>
      </div>
    </div>
  </PopoverContent>
</Popover>`

export const PopoverFeedback = `<script lang="ts">
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
  import { MessageCircleIcon } from "lucide-svelte"
</script>

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline" size="icon">
      <MessageCircleIcon />
      <span class="sr-only">Feedback</span>
    </Button>
  </PopoverTrigger>
  <PopoverContent class="w-80">
    <div class="grid gap-2">
      <div class="font-medium">Feedback</div>
      <textarea
        placeholder="Type your message here."
        class="border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 flex max-h-56 min-h-[80px] w-full rounded-lg border px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-3"
      />
      <div class="grid w-full grid-cols-2 gap-2">
        <Button size="sm">Send</Button>
        <Button variant="secondary" size="sm">Cancel</Button>
      </div>
    </div>
  </PopoverContent>
</Popover>`

export const PopoverFilter = `<script lang="ts">
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Label } from "@polyui/svelte/label"
  import { Slider } from "@polyui/svelte/slider"
  import { FunnelIcon } from "lucide-svelte"

  const filterOptions = ["Most liked", "Highest reviewed", "Newest", "Most popular"]
  let selected = ["Most liked", "Newest"]
  let price = [450]

  function toggle(label: string, checked: boolean) {
    selected = checked ? [...selected, label] : selected.filter((i) => i !== label)
  }
</script>

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline" size="icon">
      <FunnelIcon />
      <span class="sr-only">Filter</span>
    </Button>
  </PopoverTrigger>
  <PopoverContent>
    <div class="grid gap-4">
      <div class="flex items-center justify-between gap-2">
        <span class="font-medium">Filter</span>
        <Button
          variant="secondary"
          class="h-7 rounded-full px-2 py-1 text-xs"
          on:click={() => { selected = ["Most liked", "Newest"]; price = [450] }}
        >
          Reset all
        </Button>
      </div>
      <div class="flex flex-col gap-2">
        {#each filterOptions as label, index}
          <div class="flex items-center gap-2">
            <Checkbox
              id="filter-{index + 1}"
              checked={selected.includes(label)}
              onCheckedChange={(checked) => toggle(label, checked)}
            />
            <Label for="filter-{index + 1}">{label}</Label>
          </div>
        {/each}
      </div>
      <div class="grid gap-3">
        <Label>Price range</Label>
        <div class="space-y-2">
          <Slider bind:value={price} step={50} max={1000} aria-label="Price range" />
          <span class="text-muted-foreground flex w-full items-center justify-between gap-1 text-xs font-medium">
            <span>0</span>
            <span>500</span>
            <span>1000</span>
          </span>
        </div>
      </div>
    </div>
  </PopoverContent>
</Popover>`

export const PopoverSearchUsers = `<script lang="ts">
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
  import { Input } from "@polyui/svelte/input"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"
  import { SearchIcon, LoaderCircleIcon } from "lucide-svelte"

  const allUsers = [
    { image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png", name: "Howard Lloyd", fallback: "HL", notifications: 3 },
    { image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png", name: "Olivia Sparks", fallback: "OS" },
    { image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png", name: "Hallie Richards", fallback: "HR", notifications: 1 },
  ]

  let inputValue = ""
  let isLoading = false
  let filteredUsers = allUsers
  let debounceTimer: ReturnType<typeof setTimeout>

  $: {
    isLoading = !!inputValue
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      if (!inputValue.trim()) {
        filteredUsers = allUsers
        isLoading = false
      } else {
        const term = inputValue.toLowerCase()
        filteredUsers = allUsers.filter((u) => u.name.toLowerCase().includes(term))
        isLoading = false
      }
    }, 300)
  }
</script>

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline" size="icon">
      <SearchIcon />
      <span class="sr-only">Search users</span>
    </Button>
  </PopoverTrigger>
  <PopoverContent class="w-80">
    <div class="grid gap-4">
      <div class="relative">
        <div class="text-muted-foreground pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3">
          <SearchIcon class="size-4" />
        </div>
        <Input
          type="search"
          placeholder="Search users"
          bind:value={inputValue}
          class="peer px-9 [&::-webkit-search-cancel-button]:appearance-none"
        />
        {#if isLoading}
          <div class="text-muted-foreground pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-3">
            <LoaderCircleIcon class="size-4 animate-spin" />
          </div>
        {/if}
      </div>
      <ul class="space-y-2">
        {#if filteredUsers.length > 0}
          {#each filteredUsers as user}
            <li class="flex items-center gap-2">
              <Avatar class="size-6">
                <AvatarImage src={user.image} alt={user.name} />
                <AvatarFallback class="text-xs">{user.fallback}</AvatarFallback>
              </Avatar>
              <div class="flex-1 text-sm font-medium">{user.name}</div>
              {#if user.notifications}
                <span class="text-muted-foreground text-xs">
                  {user.notifications} Notification{user.notifications > 1 ? "s" : ""}
                </span>
              {/if}
            </li>
          {/each}
        {:else}
          <li class="py-2 text-center text-sm">No users found</li>
        {/if}
      </ul>
    </div>
  </PopoverContent>
</Popover>`

export const PopoverNotifications = `<script lang="ts">
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"
  import { Separator } from "@polyui/svelte/separator"
  import { BellIcon } from "lucide-svelte"

  const notificationItems = [
    { id: 1, image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png", message: "Harry assigned you task of New API implementation", fallback: "HL", time: "15 Minutes" },
    { id: 2, image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png", message: "Jerry joined team", fallback: "OS", time: "35 Minutes" },
    { id: 3, image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png", message: "Congratulate ruby for married life", fallback: "HR", time: "3 days" },
  ]

  let readMessages = [3]
</script>

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline" size="icon">
      <BellIcon />
      <span class="sr-only">Notifications</span>
    </Button>
  </PopoverTrigger>
  <PopoverContent class="w-80 p-0">
    <div class="grid">
      <div class="flex items-center justify-between gap-2 px-4 py-2.5">
        <span class="font-medium">Notifications</span>
        <Button
          variant="secondary"
          class="h-7 rounded-full px-2 py-1 text-xs"
          on:click={() => (readMessages = notificationItems.map((i) => i.id))}
        >
          Mark as all read
        </Button>
      </div>
      <Separator />
      <ul class="grid gap-4 p-2">
        {#each notificationItems as item}
          <li
            class="hover:bg-accent flex items-start gap-2 rounded-lg px-2 py-1.5 cursor-pointer"
            on:click={() => (readMessages = [...readMessages, item.id])}
          >
            <Avatar class="rounded-lg">
              <AvatarImage src={item.image} alt={item.fallback} />
              <AvatarFallback class="rounded-lg text-xs">{item.fallback}</AvatarFallback>
            </Avatar>
            <div class="flex-1 space-y-1">
              <div class="text-sm font-medium">{item.message}</div>
              <p class="text-muted-foreground text-xs">{item.time} ago</p>
            </div>
            {#if !readMessages.includes(item.id)}
              <span class="bg-primary block size-2 self-center rounded-full" />
            {/if}
          </li>
        {/each}
      </ul>
    </div>
  </PopoverContent>
</Popover>`

export const PopoverAboutCard = `<script lang="ts">
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
  import { MapPinIcon, ChevronRightIcon } from "lucide-svelte"
</script>

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline" size="icon">
      <MapPinIcon />
      <span class="sr-only">About Himalayas</span>
    </Button>
  </PopoverTrigger>
  <PopoverContent class="w-80 p-0">
    <div class="flex">
      <div class="space-y-2 p-4">
        <p class="font-medium">About Himalayas</p>
        <p class="text-muted-foreground text-xs">
          The Great Himalayan mountain ranges in the Indian sub-continent region.
        </p>
        <a
          href="https://en.wikipedia.org/wiki/Himalayas"
          target="_blank"
          rel="noopener noreferrer"
          class="flex w-fit text-xs hover:underline"
        >
          Read more
          <ChevronRightIcon class="size-4" />
        </a>
      </div>
      <img
        src="https://lp-cms-production.imgix.net/2021-01/GettyRF_450207051.jpg?height=136"
        alt="the himalayas"
        class="h-34 w-2/5 rounded-r-md object-cover"
      />
    </div>
  </PopoverContent>
</Popover>`

export const PopoverSlideLeft = `<script lang="ts">
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
  import { Input } from "@polyui/svelte/input"
  import { Separator } from "@polyui/svelte/separator"
  import { CheckIcon, CopyIcon } from "lucide-svelte"

  let copied = false

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText("SUMMER25OFF")
      copied = true
      setTimeout(() => (copied = false), 1500)
    } catch {}
  }
</script>

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Slide-in from left</Button>
  </PopoverTrigger>
  <PopoverContent class="data-open:slide-in-from-left-20 data-closed:slide-out-to-left-20 data-open:slide-in-from-top-0 data-closed:slide-out-to-top-0 data-closed:zoom-out-100 data-open:zoom-in-100 w-80 duration-400">
    <div class="flex flex-col items-center gap-4">
      <div class="space-y-1 text-center">
        <div class="text-lg font-semibold">Summer Sale Discount</div>
        <p class="text-sm">Scan this code at checkout for 25% off</p>
      </div>
      <div class="aspect-square rounded-xl border p-2">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/popover/qr-code.png?height=152"
          alt="Discount QR Code"
          class="size-38 rounded-md"
        />
      </div>
      <div class="flex w-full items-center gap-1.5">
        <Separator class="flex-1" />
        <span class="text-muted-foreground text-xs">or use coupon code</span>
        <Separator class="flex-1" />
      </div>
      <div class="flex w-full gap-2">
        <Input type="text" value="SUMMER25OFF" class="disabled:bg-muted" disabled />
        <Button variant="outline" size="icon" class="relative" on:click={handleCopy}>
          <span class={copied ? "transition-all scale-100 opacity-100" : "transition-all scale-0 opacity-0"}>
            <CheckIcon class="stroke-green-600 dark:stroke-green-400" />
          </span>
          <span class={copied ? "absolute left-2.25 transition-all scale-0 opacity-0" : "absolute left-2.25 transition-all scale-100 opacity-100"}>
            <CopyIcon />
          </span>
        </Button>
      </div>
    </div>
  </PopoverContent>
</Popover>`

export const PopoverSlideBottom = `<script lang="ts">
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
    PopoverHeader,
    PopoverTitle,
    PopoverDescription,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"
  import { Checkbox } from "@polyui/svelte/checkbox"

  const slideMembers = [
    { image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png", fallback: "HL", name: "Howard Lloyd", designation: "Product Manager" },
    { image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png", fallback: "OS", name: "Olivia Sparks", designation: "Software Engineer" },
    { image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png", fallback: "HR", name: "Hallie Richards", designation: "UI/UX Designer" },
  ]
</script>

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Slide-in from bottom</Button>
  </PopoverTrigger>
  <PopoverContent class="data-open:slide-in-from-bottom-20 data-closed:slide-out-to-bottom-20 data-closed:zoom-out-100 data-open:zoom-in-100 w-80 duration-400">
    <div class="grid gap-4">
      <PopoverHeader class="space-y-1">
        <PopoverTitle>Share to team members</PopoverTitle>
        <PopoverDescription>
          Give your team members access to this project and start collaborating in real time
        </PopoverDescription>
      </PopoverHeader>
      <div class="w-full space-y-1.5">
        <Label class="text-muted-foreground text-xs font-normal">Email address</Label>
        <div class="flex gap-2">
          <Input type="email" placeholder="example@xyz.com" class="h-8" />
          <Button type="submit" size="sm">Share invite</Button>
        </div>
      </div>
      <div class="space-y-1.5">
        <Label class="text-muted-foreground text-xs font-normal">Team members</Label>
        <ul class="grid gap-2">
          {#each slideMembers as member, index}
            <li class="flex items-center gap-3">
              <Checkbox id="member-{index + 1}" />
              <Label for="member-{index + 1}" class="flex flex-1 items-center gap-2">
                <div class="flex flex-1 items-center gap-2">
                  <Avatar class="size-6">
                    <AvatarImage src={member.image} alt={member.name} />
                    <AvatarFallback class="text-xs">{member.fallback}</AvatarFallback>
                  </Avatar>
                  <span class="text-sm font-medium">{member.name}</span>
                </div>
                <span class="text-muted-foreground text-xs">{member.designation}</span>
              </Label>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </PopoverContent>
</Popover>`

export const PopoverZoomIn = `<script lang="ts">
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@polyui/svelte/popover"
  import { Button } from "@polyui/svelte/button"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"
</script>

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Zoom in</Button>
  </PopoverTrigger>
  <PopoverContent class="data-open:!zoom-in-0 data-closed:!zoom-out-0 origin-center duration-400">
    <div class="grid gap-4">
      <div class="flex flex-col items-center gap-2">
        <Avatar class="size-20">
          <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Howard Lloyd" />
          <AvatarFallback class="text-xs">HL</AvatarFallback>
        </Avatar>
        <div class="flex flex-col items-center text-center">
          <p class="text-lg font-semibold">Howard Lloyd</p>
          <span class="text-sm">@iamhoward</span>
        </div>
      </div>
      <div class="from-border/20 via-border to-border/20 mx-auto h-px w-45 bg-gradient-to-r" />
      <p class="text-center text-sm italic">
        Product Manager @oliviasparks, passionate about building user-centric solutions that solve real problems.
      </p>
      <div class="flex justify-center gap-2 text-sm">
        <div class="font-medium">
          512 <span class="text-muted-foreground font-normal">followers</span>
        </div>
        <div class="font-medium">
          128 <span class="text-muted-foreground font-normal">following</span>
        </div>
      </div>
    </div>
  </PopoverContent>
</Popover>`
