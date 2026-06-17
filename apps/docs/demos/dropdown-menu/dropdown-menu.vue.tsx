// @ts-nocheck — Vue TSX，仅供 ?raw 代码展示，不在 Next.js React 环境中运行
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
} from "@polyui/vue/dropdown-menu"
import { Button } from "@polyui/vue/button"
import { Avatar, AvatarFallback, AvatarImage } from "@polyui/vue/avatar"
import { Badge } from "@polyui/vue/badge"
import { Switch } from "@polyui/vue/switch"
import {
  UserIcon,
  SettingsIcon,
  BellIcon,
  LogOutIcon,
  CreditCardIcon,
  DollarSignIcon,
  AlignJustifyIcon,
  Heading1Icon,
  Heading2Icon,
  PencilIcon,
  TextSearchIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ChevronsUpIcon,
  ChevronsDownIcon,
  EqualIcon,
  CircleHelpIcon,
  ReceiptIcon,
  UploadIcon,
  Trash2Icon,
  PencilLineIcon,
  CheckIcon,
} from "lucide-vue-next"
import { ref } from "vue"

export function DropdownMenuBasic() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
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
    </DropdownMenu>
  )
}

const switchUsers = [
  {
    id: 1,
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png",
    fallback: "PG",
    name: "Phillip George",
    mail: "phillip12@gmail.com",
  },
  {
    id: 2,
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png",
    fallback: "JD",
    name: "Jaylon Donin",
    mail: "jaylo-don@yahoo.com",
  },
  {
    id: 3,
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
    fallback: "TC",
    name: "Tiana Curtis",
    mail: "Tiana_curtis@gmail.com",
  },
]

export function DropdownMenuUserSwitcher() {
  const selectedUser = ref(switchUsers[0])
  return (
    <DropdownMenu>
      <DropdownMenuTrigger class="bg-secondary flex items-center gap-2 rounded-lg px-3 py-2.5">
        <Avatar>
          <AvatarImage src={selectedUser.value.src} alt={selectedUser.value.name} />
          <AvatarFallback class="text-xs">{selectedUser.value.fallback}</AvatarFallback>
        </Avatar>
        <div class="flex flex-col gap-1 text-start leading-none">
          <span class="max-w-[17ch] truncate text-sm font-semibold leading-none">{selectedUser.value.name}</span>
          <span class="text-muted-foreground max-w-[20ch] truncate text-xs">{selectedUser.value.mail}</span>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" class="w-66">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Task Assignment</DropdownMenuLabel>
          {switchUsers.map((user) => (
            <DropdownMenuItem key={user.id} onClick={() => (selectedUser.value = user)}>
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
              {selectedUser.value.id === user.id && <CheckIcon class="ml-auto" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const chatItems = [
  {
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png",
    fallback: "PG",
    name: "Phillip George",
    message: "Hii samira, thanks for the...",
    time: "9:00AM",
    newMessages: 1,
  },
  {
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png",
    fallback: "JD",
    name: "Jaylon Donin",
    message: "I'll send the texts and...",
    time: "10:00PM",
    newMessages: 3,
  },
  {
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
    fallback: "TC",
    name: "Tiana Curtis",
    message: "That's Great!",
    time: "8:30AM",
    newMessages: null,
  },
  {
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-4.png",
    fallback: "ZV",
    name: "Zaire Vetrovs",
    message: "https://www.youtub...",
    time: "5:50AM",
    newMessages: 2,
  },
  {
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
    fallback: "KP",
    name: "Kianna Philips",
    message: "Okay, It was awesome.",
    time: "6.45PM",
    newMessages: null,
  },
]

export function DropdownMenuChatList() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline">Chat List</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="w-91">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Chat List</DropdownMenuLabel>
          <DropdownMenuGroup>
            {chatItems.map((item, index) => (
              <DropdownMenuItem key={index} class="justify-between">
                <Avatar>
                  <AvatarImage src={item.src} alt={item.name} />
                  <AvatarFallback class="text-xs">{item.fallback}</AvatarFallback>
                </Avatar>
                <div class="flex flex-1 flex-col">
                  <span class="text-popover-foreground">{item.name}</span>
                  <span class="text-muted-foreground text-xs">{item.message}</span>
                </div>
                {item.newMessages ? (
                  <div class="flex flex-col items-end gap-1">
                    <span class="text-muted-foreground text-xs">{item.time}</span>
                    <Badge class="h-5 min-w-5 bg-green-600 px-1 dark:bg-green-400">{item.newMessages}</Badge>
                  </div>
                ) : (
                  <span class="text-muted-foreground text-xs">{item.time}</span>
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const contactItems = [
  {
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png",
    fallback: "AD",
    name: "Angel Dorwart",
    mail: "sbaker@hotmail.com",
  },
  {
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-7.png",
    fallback: "SR",
    name: "Skylar Rosser",
    mail: "gbaker@yahoo.com",
  },
  {
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-8.png",
    fallback: "DB",
    name: "Dulce Botosh",
    mail: "tlee@gmail.com",
  },
  {
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-9.png",
    fallback: "AS",
    name: "Ahmad Stanton",
    mail: "kdavis@hotmail.com",
  },
  {
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-10.png",
    fallback: "RG",
    name: "Randy Gouse",
    mail: "ijackson@yahoo.com",
  },
]

export function DropdownMenuContactList() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline">Contact List</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="w-91">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Contact List</DropdownMenuLabel>
          <DropdownMenuGroup>
            {contactItems.map((item, index) => (
              <DropdownMenuItem key={index} class="justify-between">
                <Avatar>
                  <AvatarImage src={item.src} alt={item.name} />
                  <AvatarFallback class="text-xs">{item.fallback}</AvatarFallback>
                </Avatar>
                <div class="flex flex-1 flex-col">
                  <span class="text-popover-foreground">{item.name}</span>
                  <span class="text-muted-foreground text-xs">{item.mail}</span>
                </div>
                <Button variant="secondary" class="h-7 cursor-pointer rounded-md px-2">
                  Send
                </Button>
              </DropdownMenuItem>
            ))}
            <DropdownMenuItem>
              <Button class="grow">Add Contact</Button>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const meetingAvatars = [
  { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png", fallback: "OS", name: "Olivia Sparks" },
  { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png", fallback: "HL", name: "Howard Lloyd" },
  { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png", fallback: "HR", name: "Hallie Richards" },
  { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-16.png", fallback: "JW", name: "Jenny Wilson" },
]

export function DropdownMenuMeetingSchedule() {
  const firstMeeting = ref(false)
  const secondMeeting = ref(true)
  const thirdMeeting = ref(false)
  const forthMeeting = ref(true)
  const fifthMeeting = ref(false)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline">Meetings Schedule</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="sm:w-124">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Today's meetings</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem class="justify-between gap-3.5" onSelect={(event) => event.preventDefault()}>
              <span class="text-popover-foreground font-medium">08:30</span>
              <div class="flex flex-1 flex-col">
                <span class="text-popover-foreground">Daily Project Review</span>
                <span class="text-muted-foreground text-xs">Team organization</span>
              </div>
              <Avatar class="max-sm:hidden">
                <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-11.png" alt="Hallie Richards" />
                <AvatarFallback class="text-xs">Angel</AvatarFallback>
              </Avatar>
              <div class="flex items-center gap-2">
                <span class="text-popover-foreground text-sm">Privacy</span>
                <Switch checked={firstMeeting.value} onCheckedChange={(v) => (firstMeeting.value = v)} />
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem class="justify-between gap-3.5" onSelect={(event) => event.preventDefault()}>
              <span class="text-popover-foreground font-medium">09:00</span>
              <div class="flex flex-1 flex-col">
                <span class="text-popover-foreground">Sprint Surge</span>
                <span class="text-muted-foreground text-xs">Daily Boost for Agile Progress</span>
              </div>
              <div class="flex -space-x-3 max-sm:hidden">
                {meetingAvatars.map((avatar, index) => (
                  <Avatar key={index} class="ring-background ring-2">
                    <AvatarImage src={avatar.src} alt={avatar.name} />
                    <AvatarFallback class="text-xs">{avatar.fallback}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <div class="flex items-center gap-2">
                <span class="text-popover-foreground text-sm">Privacy</span>
                <Switch checked={secondMeeting.value} onCheckedChange={(v) => (secondMeeting.value = v)} />
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem class="justify-between gap-3.5" onSelect={(event) => event.preventDefault()}>
              <span class="text-popover-foreground font-medium">11:45</span>
              <div class="flex flex-1 flex-col">
                <span class="text-popover-foreground">Project Status Update</span>
                <span class="text-muted-foreground text-xs">Progress Overview Update</span>
              </div>
              <Avatar class="max-sm:hidden">
                <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-12.png" alt="Hallie Richards" />
                <AvatarFallback class="text-xs">Angel</AvatarFallback>
              </Avatar>
              <div class="flex items-center gap-2">
                <span class="text-popover-foreground text-sm">Privacy</span>
                <Switch checked={thirdMeeting.value} onCheckedChange={(v) => (thirdMeeting.value = v)} />
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem class="justify-between gap-3.5" onSelect={(event) => event.preventDefault()}>
              <span class="text-popover-foreground font-medium">06:30</span>
              <div class="flex flex-1 flex-col">
                <span class="text-popover-foreground">Team Performance</span>
                <span class="text-muted-foreground text-xs">Team Metrics Evaluation</span>
              </div>
              <div class="flex -space-x-3 max-sm:hidden">
                {meetingAvatars.map((avatar, index) => (
                  <Avatar key={index} class="ring-background ring-2">
                    <AvatarImage src={avatar.src} alt={avatar.name} />
                    <AvatarFallback class="text-xs">{avatar.fallback}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <div class="flex items-center gap-2">
                <span class="text-popover-foreground text-sm">Privacy</span>
                <Switch checked={forthMeeting.value} onCheckedChange={(v) => (forthMeeting.value = v)} />
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem class="justify-between gap-3.5" onSelect={(event) => event.preventDefault()}>
              <span class="text-popover-foreground font-medium">10:50</span>
              <div class="flex flex-1 flex-col">
                <span class="text-popover-foreground">Stakeholder Feedback</span>
                <span class="text-muted-foreground text-xs">Feedback from Stakeholders</span>
              </div>
              <Avatar class="max-sm:hidden">
                <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-14.png" alt="Hallie Richards" />
                <AvatarFallback class="text-xs">Angel</AvatarFallback>
              </Avatar>
              <div class="flex items-center gap-2">
                <span class="text-popover-foreground text-sm">Privacy</span>
                <Switch checked={fifthMeeting.value} onCheckedChange={(v) => (fifthMeeting.value = v)} />
              </div>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const editItemDefs = [
  { icon: Heading1Icon, property: "Heading 1", description: "Big section or hero heading" },
  { icon: Heading2Icon, property: "Heading 2", description: "Sub section heading" },
  { icon: AlignJustifyIcon, property: "Align justify", description: "Text will fill all area" },
  { icon: TextSearchIcon, property: "Text search", description: "Find any text" },
]

export function DropdownMenuEditMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="ghost" size="icon" class="rounded-full">
          <PencilIcon />
          <span class="sr-only">Edit menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Edit text</DropdownMenuLabel>
          <DropdownMenuGroup>
            {editItemDefs.map((item, index) => (
              <DropdownMenuItem key={index}>
                <span class="flex items-center justify-center rounded-md border p-2">
                  <item.icon class="size-4" />
                </span>
                <div class="flex flex-col">
                  <span class="text-popover-foreground">{item.property}</span>
                  <span class="text-muted-foreground text-xs">{item.description}</span>
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const accountItemDefs = [
  { icon: UserIcon, label: "Profile" },
  { icon: SettingsIcon, label: "Settings" },
  { icon: CreditCardIcon, label: "Billing" },
  { icon: BellIcon, label: "Notifications" },
  { icon: LogOutIcon, label: "Sign Out" },
]

export function DropdownMenuUserMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="secondary" size="icon" class="overflow-hidden rounded-full">
          <img src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuGroup>
            {accountItemDefs.map((item, index) => (
              <DropdownMenuItem key={index}>
                <item.icon />
                <span class="text-popover-foreground">{item.label}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DropdownMenuUserProfile() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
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
    </DropdownMenu>
  )
}

export function DropdownMenuWithDestructive() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline">Align Start</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" class="w-34">
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <PencilLineIcon />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem>
            <UploadIcon />
            Share
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Trash2Icon />
            <span>Delete</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DropdownMenuWithShortcuts() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline">Align End</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" class="w-66">
        <DropdownMenuGroup>
          <DropdownMenuItem>
            New Tab<DropdownMenuShortcut>⌘ + T</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            New Window <DropdownMenuShortcut>⌘ + N</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            New Incognito Window <DropdownMenuShortcut>⌘ + ⇧ + N</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            History <DropdownMenuShortcut>⌘ + Y</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Downloads <DropdownMenuShortcut>⌥ + ⇧ + L</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const priorityItemDefs = [
  { icon: ChevronsUpIcon, color: "text-destructive", label: "Highest" },
  { icon: ChevronUpIcon, color: "text-destructive/60", label: "High" },
  { icon: EqualIcon, color: "text-amber-600 dark:text-amber-400", label: "Medium" },
  { icon: ChevronDownIcon, color: "text-green-600/60 dark:text-green-400/60", label: "Low" },
  { icon: ChevronsDownIcon, color: "text-green-600 dark:text-green-400", label: "Lowest" },
]

export function DropdownMenuPriority() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline">Bordered Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="w-56 shadow-none">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Task priority</DropdownMenuLabel>
          <DropdownMenuGroup>
            {priorityItemDefs.map((item, index) => (
              <DropdownMenuItem key={index}>
                <item.icon class={item.color} />
                {item.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DropdownMenuWithIcons() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline">Menu item with icon</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>User Profile</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <UserIcon />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <SettingsIcon />
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ReceiptIcon />
              Billing Plans
            </DropdownMenuItem>
            <DropdownMenuItem>
              <DollarSignIcon />
              Pricing
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CircleHelpIcon />
              FAQ
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DropdownMenuCheckboxes() {
  const showStatusBar = ref(true)
  const showActivityBar = ref(false)
  const showPanel = ref(false)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline">With checkbox</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={showStatusBar.value} onCheckedChange={(v) => (showStatusBar.value = v)}>
          Status Bar
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={showActivityBar.value}
          onCheckedChange={(v) => (showActivityBar.value = v)}
          disabled
        >
          API
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={showPanel.value} onCheckedChange={(v) => (showPanel.value = v)}>
          Invite users
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DropdownMenuRadio() {
  const position = ref("bottom")
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline">With radio</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={position.value} onValueChange={(v) => (position.value = v)}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right" disabled>
            Right
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DropdownMenuSlideLeft() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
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
    </DropdownMenu>
  )
}

export function DropdownMenuSlideUp() {
  const googleSwitch = ref(false)
  const twitterSwitch = ref(false)
  const linkedinSwitch = ref(false)
  const dribbbleSwitch = ref(false)
  const behanceSwitch = ref(false)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline">Slide Up Animation</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="data-[state=closed]:slide-out-to-left-0 data-[state=open]:slide-in-from-left-0 data-[state=closed]:slide-out-to-bottom-20 data-[state=open]:slide-in-from-bottom-20 data-[state=closed]:zoom-out-100 w-56 duration-400">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Apps notification</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem class="justify-between" onSelect={(event) => event.preventDefault()}>
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/google.png"
                alt="google"
                class="size-4"
              />
              <span class="flex-1">Google</span>
              <Switch checked={googleSwitch.value} onCheckedChange={(v) => (googleSwitch.value = v)} />
            </DropdownMenuItem>
            <DropdownMenuItem class="justify-between" onSelect={(event) => event.preventDefault()}>
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/twitter.png"
                alt="twitter"
                class="size-4"
              />
              <span class="flex-1">Twitter</span>
              <Switch checked={twitterSwitch.value} onCheckedChange={(v) => (twitterSwitch.value = v)} />
            </DropdownMenuItem>
            <DropdownMenuItem class="justify-between" onSelect={(event) => event.preventDefault()}>
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/linkedin.png"
                alt="linkedin"
                class="size-4"
              />
              <span class="flex-1">Linkedin</span>
              <Switch checked={linkedinSwitch.value} onCheckedChange={(v) => (linkedinSwitch.value = v)} />
            </DropdownMenuItem>
            <DropdownMenuItem class="justify-between" onSelect={(event) => event.preventDefault()}>
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/dribbble.png"
                alt="dribbble"
                class="size-4"
              />
              <span class="flex-1">Dribbble</span>
              <Switch checked={dribbbleSwitch.value} onCheckedChange={(v) => (dribbbleSwitch.value = v)} />
            </DropdownMenuItem>
            <DropdownMenuItem class="justify-between" onSelect={(event) => event.preventDefault()}>
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/behance.png"
                alt="behance"
                class="size-4"
              />
              <span class="flex-1">Behance</span>
              <Switch checked={behanceSwitch.value} onCheckedChange={(v) => (behanceSwitch.value = v)} />
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
