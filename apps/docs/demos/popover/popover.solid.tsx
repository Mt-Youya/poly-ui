// @ts-nocheck
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from "@polyui/solid/popover"
import { Button } from "@polyui/solid/button"
import { Input } from "@polyui/solid/input"
import { Label } from "@polyui/solid/label"
import { Avatar, AvatarFallback, AvatarImage } from "@polyui/solid/avatar"
import { Checkbox } from "@polyui/solid/checkbox"
import { Progress } from "@polyui/solid/progress"
import { Separator } from "@polyui/solid/separator"
import { Slider } from "@polyui/solid/slider"
import {
  BellIcon,
  CheckIcon,
  ChevronRightIcon,
  CopyIcon,
  DownloadIcon,
  FileWarningIcon,
  FunnelIcon,
  LoaderCircleIcon,
  MapPinIcon,
  MessageCircleIcon,
  SearchIcon,
} from "lucide-solid"
import { createSignal, createEffect, For } from "solid-js"

export function PopoverBasic() {
  return (
    <div class="flex flex-wrap gap-3">
      <Popover>
        <PopoverTrigger render={<Button variant="outline">Open Popover</Button>} />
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
    </div>
  )
}

export function PopoverPositioning() {
  return (
    <div class="flex flex-wrap gap-3">
      <For each={["top", "right", "bottom", "left"]}>
        {(side) => (
          <Popover>
            <PopoverTrigger render={<Button variant="outline">{side}</Button>} />
            <PopoverContent side={side}>
              <PopoverHeader>
                <PopoverTitle>Side: {side}</PopoverTitle>
              </PopoverHeader>
              <p class="text-sm text-muted-foreground">This popover appears on the {side} side.</p>
            </PopoverContent>
          </Popover>
        )}
      </For>
    </div>
  )
}

export function PopoverAlignment() {
  return (
    <div class="flex flex-wrap gap-3">
      <For each={["start", "center", "end"]}>
        {(align) => (
          <Popover>
            <PopoverTrigger render={<Button variant="outline">align: {align}</Button>} />
            <PopoverContent align={align}>
              <PopoverHeader>
                <PopoverTitle>Align: {align}</PopoverTitle>
              </PopoverHeader>
              <p class="text-sm text-muted-foreground">Aligned to the {align} of the trigger.</p>
            </PopoverContent>
          </Popover>
        )}
      </For>
    </div>
  )
}

export function PopoverWithForm() {
  return (
    <div class="flex flex-wrap gap-3">
      <Popover>
        <PopoverTrigger render={<Button variant="outline">Edit Settings</Button>} />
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
            <Button size="sm" class="w-full">
              Save changes
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export function PopoverCustomWidth() {
  return (
    <div class="flex flex-wrap gap-3">
      <Popover>
        <PopoverTrigger render={<Button variant="outline">Narrow</Button>} />
        <PopoverContent class="w-48">
          <PopoverHeader>
            <PopoverTitle>Narrow</PopoverTitle>
          </PopoverHeader>
          <p class="text-sm text-muted-foreground">A narrower popover panel.</p>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger render={<Button variant="outline">Wide</Button>} />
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
    </div>
  )
}

export function PopoverDownloadProgress() {
  const [isPaused, setIsPaused] = createSignal(false)
  const [isCanceled, setIsCanceled] = createSignal(false)
  const [value, setValue] = createSignal(0)
  const [open, setOpen] = createSignal(false)
  const [hasStarted, setHasStarted] = createSignal(false)

  createEffect(() => {
    if (open() && !hasStarted() && !isCanceled()) setHasStarted(true)
  })

  createEffect(() => {
    if (!hasStarted() || isPaused() || isCanceled()) return
    const timer = setInterval(() => {
      setValue((prev) => {
        if (prev < 100) return Math.min(100, prev + Math.floor(Math.random() * 10) + 1)
        clearInterval(timer)
        return prev
      })
    }, 500)
    return () => clearInterval(timer)
  })

  const getText = () => {
    if (isCanceled()) return "Download Canceled"
    if (isPaused()) return "Download Paused"
    if (value() === 100) return "Download Complete"
    return "Downloading File"
  }

  return (
    <Popover onOpenChange={setOpen} open={open()}>
      <PopoverTrigger
        render={
          <Button variant="outline" size="icon">
            <DownloadIcon />
            <span class="sr-only">Download File</span>
          </Button>
        }
      />
      <PopoverContent class="w-80">
        <div class="grid gap-4">
          <div class="flex items-center gap-2">
            <div class="relative flex size-6 items-center justify-center">
              <span class="border-primary absolute inset-0 rounded-full border border-dashed" />
              <DownloadIcon class="z-1 size-3" />
            </div>
            <span class="flex-1 text-sm font-medium">{getText()}</span>
            {!isCanceled() && <span class="text-sm font-semibold">{value()}%</span>}
          </div>
          <Progress value={value()} class="w-full" />
          <div class="grid grid-cols-2 gap-2">
            <Button size="sm" onClick={() => setIsPaused(!isPaused())} disabled={value() === 100 || isCanceled()}>
              {isPaused() ? "Resume" : "Pause"}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                if (value() < 100) {
                  setValue(0)
                  setIsCanceled(true)
                  setHasStarted(false)
                }
                setOpen(false)
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function PopoverDeleteConfirm() {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="outline" size="icon">
            <FileWarningIcon />
            <span class="sr-only">Delete File</span>
          </Button>
        }
      />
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
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
            <Button variant="destructive" size="sm">
              Delete File
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function PopoverFeedback() {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="outline" size="icon">
            <MessageCircleIcon />
            <span class="sr-only">Feedback</span>
          </Button>
        }
      />
      <PopoverContent class="w-80">
        <div class="grid gap-2">
          <div class="font-medium">Feedback</div>
          <textarea
            placeholder="Type your message here."
            class="border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 flex max-h-56 min-h-[80px] w-full rounded-lg border px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-3"
          />
          <div class="grid w-full grid-cols-2 gap-2">
            <Button size="sm">Send</Button>
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

const filterOptions = ["Most liked", "Highest reviewed", "Newest", "Most popular"]

export function PopoverFilter() {
  const [selected, setSelected] = createSignal(["Most liked", "Newest"])
  const [price, setPrice] = createSignal([450])
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="outline" size="icon">
            <FunnelIcon />
            <span class="sr-only">Filter</span>
          </Button>
        }
      />
      <PopoverContent>
        <div class="grid gap-4">
          <div class="flex items-center justify-between gap-2">
            <span class="font-medium">Filter</span>
            <Button
              variant="secondary"
              class="h-7 rounded-full px-2 py-1 text-xs"
              onClick={() => {
                setSelected(["Most liked", "Newest"])
                setPrice([450])
              }}
            >
              Reset all
            </Button>
          </div>
          <div class="flex flex-col gap-2">
            <For each={filterOptions}>
              {(label, index) => (
                <div class="flex items-center gap-2">
                  <Checkbox
                    id={`filter-${index() + 1}`}
                    checked={selected().includes(label)}
                    onCheckedChange={(checked) =>
                      setSelected(checked ? [...selected(), label] : selected().filter((item) => item !== label))
                    }
                  />
                  <Label for={`filter-${index() + 1}`}>{label}</Label>
                </div>
              )}
            </For>
          </div>
          <div class="grid gap-3">
            <Label>Price range</Label>
            <div class="space-y-2">
              <Slider
                value={price()}
                onValueChange={(v) => setPrice(Array.isArray(v) ? [...v] : [v])}
                step={50}
                max={1000}
                aria-label="Price range"
              />
              <span class="text-muted-foreground flex w-full items-center justify-between gap-1 text-xs font-medium">
                <span>0</span>
                <span>500</span>
                <span>1000</span>
              </span>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

const searchUsers = [
  {
    image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
    name: "Howard Lloyd",
    fallback: "HL",
    notifications: 3,
  },
  { image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png", name: "Olivia Sparks", fallback: "OS" },
  {
    image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
    name: "Hallie Richards",
    fallback: "HR",
    notifications: 1,
  },
]

export function PopoverSearchUsers() {
  const [inputValue, setInputValue] = createSignal("")
  const [isLoading, setIsLoading] = createSignal(false)
  const [filteredUsers, setFilteredUsers] = createSignal(searchUsers)
  let debounceTimer

  createEffect(() => {
    const val = inputValue()
    setIsLoading(!!val)
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      if (!val.trim()) {
        setFilteredUsers(searchUsers)
        setIsLoading(false)
        return
      }
      const term = val.toLowerCase()
      setFilteredUsers(searchUsers.filter((u) => u.name.toLowerCase().includes(term)))
      setIsLoading(false)
    }, 300)
  })

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="outline" size="icon">
            <SearchIcon />
            <span class="sr-only">Search users</span>
          </Button>
        }
      />
      <PopoverContent class="w-80">
        <div class="grid gap-4">
          <div class="relative">
            <div class="text-muted-foreground pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3">
              <SearchIcon class="size-4" />
            </div>
            <Input
              type="search"
              placeholder="Search users"
              value={inputValue()}
              onInput={(e) => setInputValue(e.target.value)}
              class="peer px-9 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {isLoading() && (
              <div class="text-muted-foreground pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-3">
                <LoaderCircleIcon class="size-4 animate-spin" />
              </div>
            )}
          </div>
          <ul class="space-y-2">
            {filteredUsers().length > 0 ? (
              <For each={filteredUsers()}>
                {(user) => (
                  <li class="flex items-center gap-2">
                    <Avatar class="size-6">
                      <AvatarImage src={user.image} alt={user.name} />
                      <AvatarFallback class="text-xs">{user.fallback}</AvatarFallback>
                    </Avatar>
                    <div class="flex-1 text-sm font-medium">{user.name}</div>
                    {user.notifications && (
                      <span class="text-muted-foreground text-xs">
                        {user.notifications} Notification{user.notifications > 1 ? "s" : ""}
                      </span>
                    )}
                  </li>
                )}
              </For>
            ) : (
              <li class="py-2 text-center text-sm">No users found</li>
            )}
          </ul>
        </div>
      </PopoverContent>
    </Popover>
  )
}

const notificationItems = [
  {
    id: 1,
    image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
    message: "Harry assigned you task of New API implementation",
    fallback: "HL",
    time: "15 Minutes",
  },
  {
    id: 2,
    image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png",
    message: "Jerry joined team",
    fallback: "OS",
    time: "35 Minutes",
  },
  {
    id: 3,
    image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
    message: "Congratulate ruby for married life",
    fallback: "HR",
    time: "3 days",
  },
]

export function PopoverNotifications() {
  const [readMessages, setReadMessages] = createSignal([3])
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="outline" size="icon">
            <BellIcon />
            <span class="sr-only">Notifications</span>
          </Button>
        }
      />
      <PopoverContent class="w-80 p-0">
        <div class="grid">
          <div class="flex items-center justify-between gap-2 px-4 py-2.5">
            <span class="font-medium">Notifications</span>
            <Button
              variant="secondary"
              class="h-7 rounded-full px-2 py-1 text-xs"
              onClick={() => setReadMessages(notificationItems.map((i) => i.id))}
            >
              Mark as all read
            </Button>
          </div>
          <Separator />
          <ul class="grid gap-4 p-2">
            <For each={notificationItems}>
              {(item) => (
                <li
                  class="hover:bg-accent flex items-start gap-2 rounded-lg px-2 py-1.5 cursor-pointer"
                  onClick={() => setReadMessages((prev) => [...prev, item.id])}
                >
                  <Avatar class="rounded-lg">
                    <AvatarImage src={item.image} alt={item.fallback} />
                    <AvatarFallback class="rounded-lg text-xs">{item.fallback}</AvatarFallback>
                  </Avatar>
                  <div class="flex-1 space-y-1">
                    <div class="text-sm font-medium">{item.message}</div>
                    <p class="text-muted-foreground text-xs">{item.time} ago</p>
                  </div>
                  {!readMessages().includes(item.id) && (
                    <span class="bg-primary block size-2 self-center rounded-full" />
                  )}
                </li>
              )}
            </For>
          </ul>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function PopoverAboutCard() {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="outline" size="icon">
            <MapPinIcon />
            <span class="sr-only">About Himalayas</span>
          </Button>
        }
      />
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
    </Popover>
  )
}

const slideMembers = [
  {
    image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
    fallback: "HL",
    name: "Howard Lloyd",
    designation: "Product Manager",
  },
  {
    image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png",
    fallback: "OS",
    name: "Olivia Sparks",
    designation: "Software Engineer",
  },
  {
    image: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
    fallback: "HR",
    name: "Hallie Richards",
    designation: "UI/UX Designer",
  },
]

export function PopoverSlideLeft() {
  const [copied, setCopied] = createSignal(false)
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("SUMMER25OFF")
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {}
  }
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Slide-in from left</Button>} />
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
            <Button variant="outline" size="icon" class="relative" onClick={handleCopy}>
              <span class={copied() ? "transition-all scale-100 opacity-100" : "transition-all scale-0 opacity-0"}>
                <CheckIcon class="stroke-green-600 dark:stroke-green-400" />
              </span>
              <span
                class={
                  copied()
                    ? "absolute left-2.25 transition-all scale-0 opacity-0"
                    : "absolute left-2.25 transition-all scale-100 opacity-100"
                }
              >
                <CopyIcon />
              </span>
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function PopoverSlideBottom() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Slide-in from bottom</Button>} />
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
              <Button type="submit" size="sm">
                Share invite
              </Button>
            </div>
          </div>
          <div class="space-y-1.5">
            <Label class="text-muted-foreground text-xs font-normal">Team members</Label>
            <ul class="grid gap-2">
              <For each={slideMembers}>
                {(member, index) => (
                  <li class="flex items-center gap-3">
                    <Checkbox id={`member-${index() + 1}`} />
                    <Label for={`member-${index() + 1}`} class="flex flex-1 items-center gap-2">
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
                )}
              </For>
            </ul>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function PopoverZoomIn() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Zoom in</Button>} />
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
    </Popover>
  )
}
