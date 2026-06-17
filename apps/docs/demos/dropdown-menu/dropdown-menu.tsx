"use client"

import { useState } from "react"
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
} from "@polyui/react/dropdown-menu"
import { Button } from "@polyui/react/button"
import { Avatar, AvatarFallback, AvatarImage } from "@polyui/react/avatar"
import { Badge } from "@polyui/react/badge"
import { Switch } from "@polyui/react/switch"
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
} from "lucide-react"

export function DropdownMenuBasic() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline">Basic</Button>} />
      <DropdownMenuContent className="w-56">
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
  const [selectedUser, setSelectedUser] = useState(switchUsers[0])
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="bg-secondary flex items-center gap-2 rounded-lg px-3 py-2.5">
        <Avatar>
          <AvatarImage src={selectedUser.src} alt={selectedUser.name} />
          <AvatarFallback className="text-xs">{selectedUser.fallback}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-1 text-start leading-none">
          <span className="max-w-[17ch] truncate text-sm font-semibold leading-none">{selectedUser.name}</span>
          <span className="text-muted-foreground max-w-[20ch] truncate text-xs">{selectedUser.mail}</span>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-66">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Task Assignment</DropdownMenuLabel>
          {switchUsers.map((user) => (
            <DropdownMenuItem key={user.id} onClick={() => setSelectedUser(user)}>
              <div className="flex items-center gap-2">
                <Avatar>
                  <AvatarImage src={user.src} alt={user.name} />
                  <AvatarFallback className="text-xs">{user.fallback}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-1 text-start leading-none">
                  <span className="max-w-[17ch] truncate text-sm font-semibold leading-none">{user.name}</span>
                  <span className="text-muted-foreground max-w-[20ch] truncate text-xs">{user.mail}</span>
                </div>
              </div>
              {selectedUser.id === user.id && <CheckIcon className="ml-auto" />}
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
      <DropdownMenuTrigger render={<Button variant="outline">Chat List</Button>} />
      <DropdownMenuContent className="w-91">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Chat List</DropdownMenuLabel>
          <DropdownMenuGroup>
            {chatItems.map((item, index) => (
              <DropdownMenuItem key={index} className="justify-between">
                <Avatar>
                  <AvatarImage src={item.src} alt={item.name} />
                  <AvatarFallback className="text-xs">{item.fallback}</AvatarFallback>
                </Avatar>
                <div className="flex flex-1 flex-col">
                  <span className="text-popover-foreground">{item.name}</span>
                  <span className="text-muted-foreground text-xs">{item.message}</span>
                </div>
                {item.newMessages ? (
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-muted-foreground text-xs">{item.time}</span>
                    <Badge className="h-5 min-w-5 bg-green-600 px-1 dark:bg-green-400">{item.newMessages}</Badge>
                  </div>
                ) : (
                  <span className="text-muted-foreground text-xs">{item.time}</span>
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
      <DropdownMenuTrigger render={<Button variant="outline">Contact List</Button>} />
      <DropdownMenuContent className="w-91">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Contact List</DropdownMenuLabel>
          <DropdownMenuGroup>
            {contactItems.map((item, index) => (
              <DropdownMenuItem key={index} className="justify-between">
                <Avatar>
                  <AvatarImage src={item.src} alt={item.name} />
                  <AvatarFallback className="text-xs">{item.fallback}</AvatarFallback>
                </Avatar>
                <div className="flex flex-1 flex-col">
                  <span className="text-popover-foreground">{item.name}</span>
                  <span className="text-muted-foreground text-xs">{item.mail}</span>
                </div>
                <Button variant="secondary" className="h-7 cursor-pointer rounded-md px-2">
                  Send
                </Button>
              </DropdownMenuItem>
            ))}
            <DropdownMenuItem>
              <Button className="grow">Add Contact</Button>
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
  const [firstMeeting, setFirstMeeting] = useState(false)
  const [secondMeeting, setSecondMeeting] = useState(true)
  const [thirdMeeting, setThirdMeeting] = useState(false)
  const [forthMeeting, setForthMeeting] = useState(true)
  const [fifthMeeting, setFifthMeeting] = useState(false)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline">Meetings Schedule</Button>} />
      <DropdownMenuContent className="sm:w-124">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Today's meetings</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem className="justify-between gap-3.5" onSelect={(event) => event.preventDefault()}>
              <span className="text-popover-foreground font-medium">08:30</span>
              <div className="flex flex-1 flex-col">
                <span className="text-popover-foreground">Daily Project Review</span>
                <span className="text-muted-foreground text-xs">Team organization</span>
              </div>
              <Avatar className="max-sm:hidden">
                <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-11.png" alt="Hallie Richards" />
                <AvatarFallback className="text-xs">Angel</AvatarFallback>
              </Avatar>
              <div className="flex items-center gap-2">
                <span className="text-popover-foreground text-sm">Privacy</span>
                <Switch checked={firstMeeting} onCheckedChange={setFirstMeeting} />
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between gap-3.5" onSelect={(event) => event.preventDefault()}>
              <span className="text-popover-foreground font-medium">09:00</span>
              <div className="flex flex-1 flex-col">
                <span className="text-popover-foreground">Sprint Surge</span>
                <span className="text-muted-foreground text-xs">Daily Boost for Agile Progress</span>
              </div>
              <div className="flex -space-x-3 max-sm:hidden">
                {meetingAvatars.map((avatar, index) => (
                  <Avatar key={index} className="ring-background ring-2">
                    <AvatarImage src={avatar.src} alt={avatar.name} />
                    <AvatarFallback className="text-xs">{avatar.fallback}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-popover-foreground text-sm">Privacy</span>
                <Switch checked={secondMeeting} onCheckedChange={setSecondMeeting} />
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between gap-3.5" onSelect={(event) => event.preventDefault()}>
              <span className="text-popover-foreground font-medium">11:45</span>
              <div className="flex flex-1 flex-col">
                <span className="text-popover-foreground">Project Status Update</span>
                <span className="text-muted-foreground text-xs">Progress Overview Update</span>
              </div>
              <Avatar className="max-sm:hidden">
                <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-12.png" alt="Hallie Richards" />
                <AvatarFallback className="text-xs">Angel</AvatarFallback>
              </Avatar>
              <div className="flex items-center gap-2">
                <span className="text-popover-foreground text-sm">Privacy</span>
                <Switch checked={thirdMeeting} onCheckedChange={setThirdMeeting} />
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between gap-3.5" onSelect={(event) => event.preventDefault()}>
              <span className="text-popover-foreground font-medium">06:30</span>
              <div className="flex flex-1 flex-col">
                <span className="text-popover-foreground">Team Performance</span>
                <span className="text-muted-foreground text-xs">Team Metrics Evaluation</span>
              </div>
              <div className="flex -space-x-3 max-sm:hidden">
                {meetingAvatars.map((avatar, index) => (
                  <Avatar key={index} className="ring-background ring-2">
                    <AvatarImage src={avatar.src} alt={avatar.name} />
                    <AvatarFallback className="text-xs">{avatar.fallback}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-popover-foreground text-sm">Privacy</span>
                <Switch checked={forthMeeting} onCheckedChange={setForthMeeting} />
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between gap-3.5" onSelect={(event) => event.preventDefault()}>
              <span className="text-popover-foreground font-medium">10:50</span>
              <div className="flex flex-1 flex-col">
                <span className="text-popover-foreground">Stakeholder Feedback</span>
                <span className="text-muted-foreground text-xs">Feedback from Stakeholders</span>
              </div>
              <Avatar className="max-sm:hidden">
                <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-14.png" alt="Hallie Richards" />
                <AvatarFallback className="text-xs">Angel</AvatarFallback>
              </Avatar>
              <div className="flex items-center gap-2">
                <span className="text-popover-foreground text-sm">Privacy</span>
                <Switch checked={fifthMeeting} onCheckedChange={setFifthMeeting} />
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
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="rounded-full" />}>
        <PencilIcon />
        <span className="sr-only">Edit menu</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Edit text</DropdownMenuLabel>
          <DropdownMenuGroup>
            {editItemDefs.map((item, index) => (
              <DropdownMenuItem key={index}>
                <span className="flex items-center justify-center rounded-md border p-2">
                  <item.icon className="size-4" />
                </span>
                <div className="flex flex-col">
                  <span className="text-popover-foreground">{item.property}</span>
                  <span className="text-muted-foreground text-xs">{item.description}</span>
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
      <DropdownMenuTrigger render={<Button variant="secondary" size="icon" className="overflow-hidden rounded-full" />}>
        <img src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuGroup>
            {accountItemDefs.map((item, index) => (
              <DropdownMenuItem key={index}>
                <item.icon />
                <span className="text-popover-foreground">{item.label}</span>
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
      <DropdownMenuTrigger render={<Button variant="outline">User Profile</Button>} />
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel className="flex items-center gap-2">
          <Avatar>
            <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" alt="Phillip George" />
            <AvatarFallback className="text-xs">PG</AvatarFallback>
          </Avatar>
          <div className="flex flex-1 flex-col">
            <span className="text-popover-foreground">Phillip George</span>
            <span className="text-muted-foreground text-xs font-normal">phillip@example.com</span>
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
      <DropdownMenuTrigger render={<Button variant="outline">Align Start</Button>} />
      <DropdownMenuContent align="start" className="w-34">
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
      <DropdownMenuTrigger render={<Button variant="outline">Align End</Button>} />
      <DropdownMenuContent align="end" className="w-66">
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
      <DropdownMenuTrigger render={<Button variant="outline">Bordered Menu</Button>} />
      <DropdownMenuContent className="w-56 shadow-none">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Task priority</DropdownMenuLabel>
          <DropdownMenuGroup>
            {priorityItemDefs.map((item, index) => (
              <DropdownMenuItem key={index}>
                <item.icon className={item.color} />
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
      <DropdownMenuTrigger render={<Button variant="outline">Menu item with icon</Button>} />
      <DropdownMenuContent className="w-56">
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
  const [showStatusBar, setShowStatusBar] = useState(true)
  const [showActivityBar, setShowActivityBar] = useState(false)
  const [showPanel, setShowPanel] = useState(false)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline">With checkbox</Button>} />
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={showStatusBar} onCheckedChange={setShowStatusBar}>
          Status Bar
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={showActivityBar} onCheckedChange={setShowActivityBar} disabled>
          API
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={showPanel} onCheckedChange={setShowPanel}>
          Invite users
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DropdownMenuRadio() {
  const [position, setPosition] = useState("bottom")
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline">With radio</Button>} />
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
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
      <DropdownMenuTrigger render={<Button variant="outline">Slide Left Animation</Button>} />
      <DropdownMenuContent
        align="start"
        className="data-[state=closed]:slide-out-to-left-20 data-[state=open]:slide-in-from-left-20 data-[state=closed]:zoom-out-100 data-[state=open]:zoom-in-100 w-56 duration-400"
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
  const [googleSwitch, setGoogleSwitch] = useState(false)
  const [twitterSwitch, setTwitterSwitch] = useState(false)
  const [linkedinSwitch, setLinkedinSwitch] = useState(false)
  const [dribbbleSwitch, setDribbbleSwitch] = useState(false)
  const [behanceSwitch, setBehanceSwitch] = useState(false)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline">Slide Up Animation</Button>} />
      <DropdownMenuContent className="data-[state=closed]:slide-out-to-left-0 data-[state=open]:slide-in-from-left-0 data-[state=closed]:slide-out-to-bottom-20 data-[state=open]:slide-in-from-bottom-20 data-[state=closed]:zoom-out-100 w-56 duration-400">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Apps notification</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem className="justify-between" onSelect={(event) => event.preventDefault()}>
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/google.png"
                alt="google"
                className="size-4"
              />
              <span className="flex-1">Google</span>
              <Switch checked={googleSwitch} onCheckedChange={setGoogleSwitch} />
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between" onSelect={(event) => event.preventDefault()}>
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/twitter.png"
                alt="twitter"
                className="size-4"
              />
              <span className="flex-1">Twitter</span>
              <Switch checked={twitterSwitch} onCheckedChange={setTwitterSwitch} />
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between" onSelect={(event) => event.preventDefault()}>
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/linkedin.png"
                alt="linkedin"
                className="size-4"
              />
              <span className="flex-1">Linkedin</span>
              <Switch checked={linkedinSwitch} onCheckedChange={setLinkedinSwitch} />
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between" onSelect={(event) => event.preventDefault()}>
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/dribbble.png"
                alt="dribbble"
                className="size-4"
              />
              <span className="flex-1">Dribbble</span>
              <Switch checked={dribbbleSwitch} onCheckedChange={setDribbbleSwitch} />
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between" onSelect={(event) => event.preventDefault()}>
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/components/dropdown/behance.png"
                alt="behance"
                className="size-4"
              />
              <span className="flex-1">Behance</span>
              <Switch checked={behanceSwitch} onCheckedChange={setBehanceSwitch} />
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
