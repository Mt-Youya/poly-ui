/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const DropdownMenuBasic = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
    DropdownMenuPortal,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Basic</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="w-56">
    <DropdownMenuGroup>
      <DropdownMenuLabel>My Account</DropdownMenuLabel>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuItem>Profile</DropdownMenuItem>
      <DropdownMenuItem>Billing</DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
        <DropdownMenuPortal>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email</DropdownMenuItem>
            <DropdownMenuItem>Message</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>More...</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuPortal>
      </DropdownMenuSub>
      <DropdownMenuItem>GitHub</DropdownMenuItem>
      <DropdownMenuItem>Support</DropdownMenuItem>
      <DropdownMenuItem disabled>API</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuWithDestructive = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Align Start</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="start" class="w-34">
    <DropdownMenuGroup>
      <DropdownMenuItem>Edit</DropdownMenuItem>
      <DropdownMenuItem>Share</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuWithShortcuts = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Align End</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end" class="w-66">
    <DropdownMenuGroup>
      <DropdownMenuItem>
        New Tab
        <DropdownMenuShortcut>⌘ + T</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        New Window
        <DropdownMenuShortcut>⌘ + N</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        New Incognito Window
        <DropdownMenuShortcut>⌘ + ⇧ + N</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        History
        <DropdownMenuShortcut>⌘ + Y</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        Downloads
        <DropdownMenuShortcut>⌥ + ⇧ + L</DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuWithIcons = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Menu item with icon</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="w-56">
    <DropdownMenuGroup>
      <DropdownMenuLabel>User Profile</DropdownMenuLabel>
      <DropdownMenuGroup>
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuItem>Billing Plans</DropdownMenuItem>
        <DropdownMenuItem>Pricing</DropdownMenuItem>
        <DropdownMenuItem>FAQ</DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuUserSwitcher = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
  } from "@polyui/svelte/dropdown-menu"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"

  const switchUsers = [
    { id: 1, src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png", fallback: "PG", name: "Phillip George", mail: "phillip12@gmail.com" },
    { id: 2, src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png", fallback: "JD", name: "Jaylon Donin", mail: "jaylo-don@yahoo.com" },
    { id: 3, src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png", fallback: "TC", name: "Tiana Curtis", mail: "Tiana_curtis@gmail.com" },
  ]

  let selectedUser = switchUsers[0]
</script>

<DropdownMenu>
  <DropdownMenuTrigger class="bg-secondary flex items-center gap-2 rounded-lg px-3 py-2.5">
    <Avatar>
      <AvatarImage src={selectedUser.src} alt={selectedUser.name} />
      <AvatarFallback class="text-xs">{selectedUser.fallback}</AvatarFallback>
    </Avatar>
    <div class="flex flex-col gap-1 text-start leading-none">
      <span class="max-w-[17ch] truncate text-sm font-semibold leading-none">{selectedUser.name}</span>
      <span class="text-muted-foreground max-w-[20ch] truncate text-xs">{selectedUser.mail}</span>
    </div>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="start" class="w-66">
    <DropdownMenuGroup>
      <DropdownMenuLabel>Task Assignment</DropdownMenuLabel>
      {#each switchUsers as user}
        <DropdownMenuItem onclick={() => (selectedUser = user)}>
          <div class="flex items-center gap-2">
            <Avatar>
              <AvatarImage src={user.src} alt={user.name} />
              <AvatarFallback class="text-xs">{user.fallback}</AvatarFallback>
            </Avatar>
            <div class="flex flex-col gap-1 text-start leading-none">
              <span class="max-w-[17ch] truncate text-sm font-semibold leading-none">{user.name}</span>
              <span class="text-muted-foreground max-w-[20ch] truncate text-xs">{user.mail}</span>
            </div>
          </div>
        </DropdownMenuItem>
      {/each}
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuChatList = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"
  import { Badge } from "@polyui/svelte/badge"

  const chatItems = [
    { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png", fallback: "PG", name: "Phillip George", message: "Hii samira, thanks for the...", time: "9:00AM", newMessages: 1 },
    { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png", fallback: "JD", name: "Jaylon Donin", message: "I'll send the texts and...", time: "10:00PM", newMessages: 3 },
    { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png", fallback: "TC", name: "Tiana Curtis", message: "That's Great!", time: "8:30AM", newMessages: null },
    { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-4.png", fallback: "ZV", name: "Zaire Vetrovs", message: "https://www.youtub...", time: "5:50AM", newMessages: 2 },
    { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png", fallback: "KP", name: "Kianna Philips", message: "Okay, It was awesome.", time: "6.45PM", newMessages: null },
  ]
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Chat List</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="w-91">
    <DropdownMenuGroup>
      <DropdownMenuLabel>Chat List</DropdownMenuLabel>
      <DropdownMenuGroup>
        {#each chatItems as item}
          <DropdownMenuItem class="justify-between">
            <Avatar>
              <AvatarImage src={item.src} alt={item.name} />
              <AvatarFallback class="text-xs">{item.fallback}</AvatarFallback>
            </Avatar>
            <div class="flex flex-1 flex-col">
              <span class="text-popover-foreground">{item.name}</span>
              <span class="text-muted-foreground text-xs">{item.message}</span>
            </div>
            {#if item.newMessages}
              <div class="flex flex-col items-end gap-1">
                <span class="text-muted-foreground text-xs">{item.time}</span>
                <Badge class="h-5 min-w-5 bg-green-600 px-1 dark:bg-green-400">{item.newMessages}</Badge>
              </div>
            {:else}
              <span class="text-muted-foreground text-xs">{item.time}</span>
            {/if}
          </DropdownMenuItem>
        {/each}
      </DropdownMenuGroup>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuContactList = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"

  const contactItems = [
    { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png", fallback: "AD", name: "Angel Dorwart", mail: "sbaker@hotmail.com" },
    { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-7.png", fallback: "SR", name: "Skylar Rosser", mail: "gbaker@yahoo.com" },
    { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-8.png", fallback: "DB", name: "Dulce Botosh", mail: "tlee@gmail.com" },
    { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-9.png", fallback: "AS", name: "Ahmad Stanton", mail: "kdavis@hotmail.com" },
    { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-10.png", fallback: "RG", name: "Randy Gouse", mail: "ijackson@yahoo.com" },
  ]
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Contact List</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="w-91">
    <DropdownMenuGroup>
      <DropdownMenuLabel>Contact List</DropdownMenuLabel>
      <DropdownMenuGroup>
        {#each contactItems as item}
          <DropdownMenuItem class="justify-between">
            <Avatar>
              <AvatarImage src={item.src} alt={item.name} />
              <AvatarFallback class="text-xs">{item.fallback}</AvatarFallback>
            </Avatar>
            <div class="flex flex-1 flex-col">
              <span class="text-popover-foreground">{item.name}</span>
              <span class="text-muted-foreground text-xs">{item.mail}</span>
            </div>
            <Button variant="secondary" class="h-7 cursor-pointer rounded-md px-2">Send</Button>
          </DropdownMenuItem>
        {/each}
        <DropdownMenuItem>
          <Button class="grow">Add Contact</Button>
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuMeetingSchedule = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"
  import { Switch } from "@polyui/svelte/switch"

  let firstMeeting = false
  let secondMeeting = true
  let thirdMeeting = false
  let forthMeeting = true
  let fifthMeeting = false
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Meetings Schedule</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="sm:w-124">
    <DropdownMenuGroup>
      <DropdownMenuLabel>Today's meetings</DropdownMenuLabel>
      <DropdownMenuGroup>
        <DropdownMenuItem class="justify-between gap-3.5">
          <span class="text-popover-foreground font-medium">08:30</span>
          <div class="flex flex-1 flex-col">
            <span class="text-popover-foreground">Daily Project Review</span>
            <span class="text-muted-foreground text-xs">Team organization</span>
          </div>
          <Avatar class="max-sm:hidden">
            <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-11.png" alt="Angel" />
            <AvatarFallback class="text-xs">Angel</AvatarFallback>
          </Avatar>
          <div class="flex items-center gap-2">
            <span class="text-popover-foreground text-sm">Privacy</span>
            <Switch bind:checked={firstMeeting} />
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem class="justify-between gap-3.5">
          <span class="text-popover-foreground font-medium">09:00</span>
          <div class="flex flex-1 flex-col">
            <span class="text-popover-foreground">Sprint Surge</span>
            <span class="text-muted-foreground text-xs">Daily Boost for Agile Progress</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-popover-foreground text-sm">Privacy</span>
            <Switch bind:checked={secondMeeting} />
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem class="justify-between gap-3.5">
          <span class="text-popover-foreground font-medium">11:45</span>
          <div class="flex flex-1 flex-col">
            <span class="text-popover-foreground">Project Status Update</span>
            <span class="text-muted-foreground text-xs">Progress Overview Update</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-popover-foreground text-sm">Privacy</span>
            <Switch bind:checked={thirdMeeting} />
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem class="justify-between gap-3.5">
          <span class="text-popover-foreground font-medium">06:30</span>
          <div class="flex flex-1 flex-col">
            <span class="text-popover-foreground">Team Performance</span>
            <span class="text-muted-foreground text-xs">Team Metrics Evaluation</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-popover-foreground text-sm">Privacy</span>
            <Switch bind:checked={forthMeeting} />
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem class="justify-between gap-3.5">
          <span class="text-popover-foreground font-medium">10:50</span>
          <div class="flex flex-1 flex-col">
            <span class="text-popover-foreground">Stakeholder Feedback</span>
            <span class="text-muted-foreground text-xs">Feedback from Stakeholders</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-popover-foreground text-sm">Privacy</span>
            <Switch bind:checked={fifthMeeting} />
          </div>
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuEditMenu = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
  import { Heading1, Heading2, AlignJustify, TextSearch, Pencil } from "lucide-svelte"

  const editItems = [
    { icon: Heading1, property: "Heading 1", description: "Big section or hero heading" },
    { icon: Heading2, property: "Heading 2", description: "Sub section heading" },
    { icon: AlignJustify, property: "Align justify", description: "Text will fill all area" },
    { icon: TextSearch, property: "Text search", description: "Find any text" },
  ]
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" size="icon" class="rounded-full">
      <Pencil />
      <span class="sr-only">Edit menu</span>
    </Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="w-56">
    <DropdownMenuGroup>
      <DropdownMenuLabel>Edit text</DropdownMenuLabel>
      <DropdownMenuGroup>
        {#each editItems as item}
          <DropdownMenuItem>
            <span class="flex items-center justify-center rounded-md border p-2">
              <svelte:component this={item.icon} class="size-4" />
            </span>
            <div class="flex flex-col">
              <span class="text-popover-foreground">{item.property}</span>
              <span class="text-muted-foreground text-xs">{item.description}</span>
            </div>
          </DropdownMenuItem>
        {/each}
      </DropdownMenuGroup>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuUserMenu = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
  import { User, Settings, CreditCard, Bell, LogOut } from "lucide-svelte"

  const accountItems = [
    { icon: User, label: "Profile" },
    { icon: Settings, label: "Settings" },
    { icon: CreditCard, label: "Billing" },
    { icon: Bell, label: "Notifications" },
    { icon: LogOut, label: "Sign Out" },
  ]
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="secondary" size="icon" class="overflow-hidden rounded-full">
      <img src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
    </Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="w-56">
    <DropdownMenuGroup>
      <DropdownMenuLabel>My Account</DropdownMenuLabel>
      <DropdownMenuGroup>
        {#each accountItems as item}
          <DropdownMenuItem>
            <svelte:component this={item.icon} />
            <span class="text-popover-foreground">{item.label}</span>
          </DropdownMenuItem>
        {/each}
      </DropdownMenuGroup>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuUserProfile = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
    DropdownMenuPortal,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">User Profile</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="w-56">
    <DropdownMenuLabel class="flex items-center gap-2">
      <Avatar>
        <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" alt="Phillip George" />
        <AvatarFallback class="text-xs">PG</AvatarFallback>
      </Avatar>
      <div class="flex flex-1 flex-col">
        <span class="text-popover-foreground">Phillip George</span>
        <span class="text-muted-foreground text-xs font-normal">phillip@example.com</span>
      </div>
    </DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuItem>Profile</DropdownMenuItem>
      <DropdownMenuItem>Billing</DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
        <DropdownMenuPortal>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email</DropdownMenuItem>
            <DropdownMenuItem>Message</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>More...</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuPortal>
      </DropdownMenuSub>
      <DropdownMenuItem>GitHub</DropdownMenuItem>
      <DropdownMenuItem>Support</DropdownMenuItem>
      <DropdownMenuItem disabled>API</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuPriority = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
  import { ChevronsUp, ChevronUp, Equal, ChevronDown, ChevronsDown } from "lucide-svelte"

  const priorityItems = [
    { icon: ChevronsUp, color: "text-destructive", label: "Highest" },
    { icon: ChevronUp, color: "text-destructive/60", label: "High" },
    { icon: Equal, color: "text-amber-600 dark:text-amber-400", label: "Medium" },
    { icon: ChevronDown, color: "text-green-600/60 dark:text-green-400/60", label: "Low" },
    { icon: ChevronsDown, color: "text-green-600 dark:text-green-400", label: "Lowest" },
  ]
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Bordered Menu</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="w-56 shadow-none">
    <DropdownMenuGroup>
      <DropdownMenuLabel>Task priority</DropdownMenuLabel>
      <DropdownMenuGroup>
        {#each priorityItems as item}
          <DropdownMenuItem>
            <svelte:component this={item.icon} class={item.color} />
            {item.label}
          </DropdownMenuItem>
        {/each}
      </DropdownMenuGroup>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuCheckboxes = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuCheckboxItem,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"

  let showStatusBar = true
  let showActivityBar = false
  let showPanel = false
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">With checkbox</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="w-56">
    <DropdownMenuGroup>
      <DropdownMenuLabel>Appearance</DropdownMenuLabel>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuCheckboxItem bind:checked={showStatusBar}>
      Status Bar
    </DropdownMenuCheckboxItem>
    <DropdownMenuCheckboxItem bind:checked={showActivityBar} disabled>
      API
    </DropdownMenuCheckboxItem>
    <DropdownMenuCheckboxItem bind:checked={showPanel}>
      Invite users
    </DropdownMenuCheckboxItem>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuRadio = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"

  let position = "bottom"
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">With radio</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="w-56">
    <DropdownMenuGroup>
      <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuRadioGroup bind:value={position}>
      <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="right" disabled>Right</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuSlideLeft = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuSeparator,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Slide Left Animation</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent
    align="start"
    class="data-[state=closed]:slide-out-to-left-20 data-[state=open]:slide-in-from-left-20 data-[state=closed]:zoom-out-100 data-[state=open]:zoom-in-100 w-56 duration-400"
  >
    <DropdownMenuGroup>
      <DropdownMenuLabel>Settings</DropdownMenuLabel>
      <DropdownMenuGroup>
        <DropdownMenuItem>My Profile</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuItem>Billing</DropdownMenuItem>
        <DropdownMenuItem>FAQs</DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuLabel>Contact</DropdownMenuLabel>
      <DropdownMenuGroup>
        <DropdownMenuItem>Call Support</DropdownMenuItem>
        <DropdownMenuItem>Chat with us</DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

export const DropdownMenuSlideUp = `<script lang="ts">
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
  } from "@polyui/svelte/dropdown-menu"
  import { Button } from "@polyui/svelte/button"
  import { Switch } from "@polyui/svelte/switch"

  let googleSwitch = false
  let twitterSwitch = false
  let linkedinSwitch = false
  let dribbbleSwitch = false
  let behanceSwitch = false
</script>

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Slide Up Animation</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="data-[state=closed]:slide-out-to-left-0 data-[state=open]:slide-in-from-left-0 data-[state=closed]:slide-out-to-bottom-20 data-[state=open]:slide-in-from-bottom-20 data-[state=closed]:zoom-out-100 w-56 duration-400">
    <DropdownMenuGroup>
      <DropdownMenuLabel>Apps notification</DropdownMenuLabel>
      <DropdownMenuGroup>
        <DropdownMenuItem class="justify-between">
          <img src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/google.png" alt="google" class="size-4" />
          <span class="flex-1">Google</span>
          <Switch bind:checked={googleSwitch} />
        </DropdownMenuItem>
        <DropdownMenuItem class="justify-between">
          <img src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/twitter.png" alt="twitter" class="size-4" />
          <span class="flex-1">Twitter</span>
          <Switch bind:checked={twitterSwitch} />
        </DropdownMenuItem>
        <DropdownMenuItem class="justify-between">
          <img src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/linkedin.png" alt="linkedin" class="size-4" />
          <span class="flex-1">Linkedin</span>
          <Switch bind:checked={linkedinSwitch} />
        </DropdownMenuItem>
        <DropdownMenuItem class="justify-between">
          <img src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/dribbble.png" alt="dribbble" class="size-4" />
          <span class="flex-1">Dribbble</span>
          <Switch bind:checked={dribbbleSwitch} />
        </DropdownMenuItem>
        <DropdownMenuItem class="justify-between">
          <img src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/behance.png" alt="behance" class="size-4" />
          <span class="flex-1">Behance</span>
          <Switch bind:checked={behanceSwitch} />
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`
