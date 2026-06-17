// @ts-nocheck — 此文件仅供文档代码展示（?raw 读取），不在 Next.js React 环境下运行
import { createSignal } from "solid-js"
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@polyui/solid/collapsible"
import { Button } from "@polyui/solid/button"
import { Checkbox } from "@polyui/solid/checkbox"
import { Label } from "@polyui/solid/label"
import {
  ChevronRightIcon,
  FileIcon,
  FolderIcon,
  FolderOpenIcon,
  ChevronsUpDownIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  PlusIcon,
  UserIcon,
  PanelsTopLeftIcon,
  CircleSmallIcon,
  SettingsIcon,
  LogOutIcon,
  UsersIcon,
} from "lucide-solid"

export function CollapsibleBasic() {
  return (
    <Collapsible class="flex w-full max-w-[350px] flex-col gap-2">
      <div class="flex items-center justify-between gap-4 px-4">
        <div class="text-sm font-semibold">@peduarte starred 3 repositories</div>
        <CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" />}>
          <ChevronsUpDownIcon class="size-4" />
          <span class="sr-only">Toggle</span>
        </CollapsibleTrigger>
      </div>
      <div class="rounded-md border px-4 py-2 font-mono text-sm">@radix-ui/primitives</div>
      <CollapsibleContent class="flex flex-col gap-2">
        <div class="rounded-md border px-4 py-2 font-mono text-sm">@radix-ui/colors</div>
        <div class="rounded-md border px-4 py-2 font-mono text-sm">@stitches/react</div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export function CollapsibleFileTree() {
  const fileTree = [
    {
      name: "components",
      type: "folder",
      children: [
        {
          name: "ui",
          type: "folder",
          children: [
            { name: "button.tsx", type: "file" },
            { name: "input.tsx", type: "file" },
            { name: "sidebar.tsx", type: "file" },
          ],
        },
        { name: "app-sidebar.tsx", type: "file" },
      ],
    },
    { name: "hooks", type: "folder", children: [{ name: "use-mobile.ts", type: "file" }] },
    { name: "lib", type: "folder", children: [{ name: "utils.ts", type: "file" }] },
    { name: "components.json", type: "file" },
  ]

  function FileTreeNode({ item, level }) {
    if (item.type === "file") {
      return (
        <div
          class="flex items-center gap-2 rounded-md p-1 outline-none"
          style={{ paddingLeft: `${level === 0 ? 1.75 : 3.25}rem` }}
        >
          <FileIcon class="size-4 shrink-0" />
          <span class="text-muted-foreground text-sm">{item.name}</span>
        </div>
      )
    }
    return (
      <Collapsible class="flex flex-col gap-1.5" style={{ paddingLeft: `${level === 0 ? 0 : 1.5}rem` }}>
        <CollapsibleTrigger class="flex items-center gap-2 rounded-md p-1 outline-none">
          <ChevronRightIcon class="size-4 shrink-0 transition-transform [[data-state='open']>&]:rotate-90" />
          <FolderIcon class="size-4 shrink-0 [[data-state=open]>&]:hidden" />
          <FolderOpenIcon class="size-4 shrink-0 [[data-state=closed]>&]:hidden" />
          <span class="text-sm">{item.name}</span>
        </CollapsibleTrigger>
        <CollapsibleContent class="flex flex-col gap-1.5">
          {item.children.map((child) => (
            <FileTreeNode item={child} level={level + 1} />
          ))}
        </CollapsibleContent>
      </Collapsible>
    )
  }

  return (
    <div class="flex w-full max-w-48 flex-col gap-2">
      {fileTree.map((item) => (
        <FileTreeNode item={item} level={0} />
      ))}
    </div>
  )
}

export function CollapsibleList() {
  const tasks = [
    { fallback: "HL", name: "Howard Lloyd", designation: "Product Manager", percentage: 90 },
    { fallback: "OS", name: "Olivia Sparks", designation: "Software Engineer", percentage: 60 },
    { fallback: "HR", name: "Hallie Richards", designation: "UI/UX Designer", percentage: 80 },
    { fallback: "JW", name: "Jenny Wilson", designation: "Junior Developer", percentage: 15 },
  ]

  return (
    <Collapsible class="flex w-full max-w-[350px] flex-col items-start gap-4">
      <div class="font-medium">Today's task completion</div>
      <ul class="flex w-full flex-col gap-2">
        {tasks.slice(0, 2).map((task) => (
          <li class="flex items-start gap-4">
            <div class="flex size-10 items-center justify-center rounded-full bg-muted text-sm font-medium">
              {task.fallback}
            </div>
            <div class="flex flex-1 flex-col">
              <div class="text-sm font-medium">{task.name}</div>
              <p class="text-muted-foreground text-xs">{task.designation}</p>
            </div>
            <span class="text-muted-foreground text-sm">{task.percentage}%</span>
          </li>
        ))}
        <CollapsibleContent class="flex flex-col gap-2">
          {tasks.slice(2).map((task) => (
            <li class="flex items-start gap-4">
              <div class="flex size-10 items-center justify-center rounded-full bg-muted text-sm font-medium">
                {task.fallback}
              </div>
              <div class="flex flex-1 flex-col">
                <div class="text-sm font-medium">{task.name}</div>
                <p class="text-muted-foreground text-xs">{task.designation}</p>
              </div>
              <span class="text-muted-foreground text-sm">{task.percentage}%</span>
            </li>
          ))}
        </CollapsibleContent>
      </ul>
      <CollapsibleTrigger render={<Button variant="outline" size="sm" />}>
        <span class="[[data-state=open]>&]:hidden">Show more</span>
        <span class="[[data-state=closed]>&]:hidden">Show less</span>
        <ChevronUpIcon class="[[data-state=closed]>&]:rotate-180" />
      </CollapsibleTrigger>
    </Collapsible>
  )
}

export function CollapsibleProfiles() {
  const profileUsers = [
    {
      fallback: "HL",
      name: "Howard Lloyd",
      bio: "Senior Product Manager with 8+ years of experience.",
      projects: 5,
      followers: 120,
      followed: false,
    },
    {
      fallback: "OS",
      name: "Olivia Sparks",
      bio: "Full-stack Software Engineer specializing in React and Node.js.",
      projects: 3,
      followers: 95,
      followed: true,
    },
    {
      fallback: "HR",
      name: "Hallie Richards",
      bio: "Creative UI/UX Designer with expertise in user research.",
      projects: 4,
      followers: 80,
      followed: false,
    },
  ]

  return (
    <ul class="flex w-full max-w-[350px] flex-col gap-4">
      {profileUsers.map((user) => (
        <Collapsible>
          <li class="flex flex-col gap-2">
            <CollapsibleTrigger class="flex w-full items-center justify-between gap-4">
              <div class="flex items-center gap-2">
                <div class="flex size-10 items-center justify-center rounded-full bg-muted text-sm font-medium">
                  {user.fallback}
                </div>
                <span class="font-medium">{user.name}</span>
              </div>
              <ChevronRightIcon class="size-4 transition-transform [[data-state=open]_&]:rotate-90" />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div class="flex flex-col gap-2 pl-12">
                <p class="text-muted-foreground text-sm">{user.bio}</p>
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-4">
                    <span class="flex items-center gap-1.5 text-sm">
                      <UserIcon class="size-4" />
                      {user.followers}
                    </span>
                    <span class="flex items-center gap-1.5 text-sm">
                      <PanelsTopLeftIcon class="size-4" />
                      {user.projects}
                    </span>
                  </div>
                  {user.followed ? (
                    <Button variant="outline" class="h-7 rounded-full px-3 py-1 text-xs">
                      Following
                    </Button>
                  ) : (
                    <Button class="h-7 rounded-full px-3 py-1 text-xs">
                      Follow
                      <PlusIcon />
                    </Button>
                  )}
                </div>
              </div>
            </CollapsibleContent>
          </li>
        </Collapsible>
      ))}
    </ul>
  )
}

export function CollapsibleFilter() {
  const priceRanges = ["Under $25", "$25 - $50", "$50 - $100", "Over $100"]
  const brands = ["Apple", "Samsung", "Sony", "LG"]
  const [selectedPrices, setSelectedPrices] = createSignal([])
  const [selectedBrands, setSelectedBrands] = createSignal(["Apple"])

  return (
    <div class="w-full max-w-[350px] space-y-3">
      <Collapsible class="flex flex-col gap-2" defaultOpen>
        <div class="flex items-center justify-between gap-4 px-4">
          <div class="text-sm font-semibold">Price Range</div>
          <CollapsibleTrigger class="group">
            <ChevronDownIcon class="text-muted-foreground size-4 transition-transform group-data-[state=open]:rotate-180" />
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent class="flex flex-col gap-2 px-4">
          {priceRanges.map((range) => (
            <div class="flex items-center gap-2">
              <Checkbox
                id={`price-${range}`}
                checked={selectedPrices().includes(range)}
                onCheckedChange={(c) =>
                  setSelectedPrices(c ? [...selectedPrices(), range] : selectedPrices().filter((r) => r !== range))
                }
              />
              <Label for={`price-${range}`}>{range}</Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      <div class="border-t" />

      <Collapsible class="flex flex-col gap-2" defaultOpen>
        <div class="flex items-center justify-between gap-4 px-4">
          <div class="text-sm font-semibold">Brand</div>
          <CollapsibleTrigger class="group">
            <ChevronDownIcon class="text-muted-foreground size-4 transition-transform group-data-[state=open]:rotate-180" />
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent class="flex flex-col gap-2 px-4">
          {brands.map((brand) => (
            <div class="flex items-center gap-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrands().includes(brand)}
                onCheckedChange={(c) =>
                  setSelectedBrands(c ? [...selectedBrands(), brand] : selectedBrands().filter((b) => b !== brand))
                }
              />
              <Label for={`brand-${brand}`}>{brand}</Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}

export function CollapsibleFAQ() {
  const [isTrackOrderOpen, setIsTrackOrderOpen] = createSignal(true)
  const [isCancelOrderOpen, setIsCancelOrderOpen] = createSignal(false)

  return (
    <div class="w-full max-w-sm space-y-4">
      <div class="space-y-2">
        <p class="font-medium">How can I track my order?</p>
        <Collapsible open={isTrackOrderOpen()} onOpenChange={setIsTrackOrderOpen} class="space-y-2">
          <CollapsibleContent>
            <p class="text-sm">
              To track your order, simply log in to your account and navigate to the order history section. You'll find
              detailed information about your order status and tracking number there.
            </p>
          </CollapsibleContent>
          <CollapsibleTrigger>
            <span class="text-muted-foreground text-sm underline">
              {isTrackOrderOpen() ? "Hide answer" : "Show answer"}
            </span>
          </CollapsibleTrigger>
        </Collapsible>
      </div>
      <div class="space-y-2">
        <p class="font-medium">Can I cancel my order?</p>
        <Collapsible open={isCancelOrderOpen()} onOpenChange={setIsCancelOrderOpen} class="space-y-2">
          <CollapsibleContent>
            <p class="text-sm">
              Scheduled delivery orders can be cancelled 72 hours prior to your selected delivery date for a full
              refund.
            </p>
          </CollapsibleContent>
          <CollapsibleTrigger>
            <span class="text-muted-foreground text-sm underline">
              {isCancelOrderOpen() ? "Hide answer" : "Show answer"}
            </span>
          </CollapsibleTrigger>
        </Collapsible>
      </div>
    </div>
  )
}

export function CollapsibleCard() {
  return (
    <div class="w-full max-w-md rounded-xl border pb-0 shadow-sm">
      <Collapsible>
        <div class="flex items-center justify-between px-6 pb-6 pt-6">
          <h3 class="font-semibold">How do I track my order?</h3>
          <CollapsibleTrigger render={<Button variant="outline" size="sm" />}>
            <span class="[[data-state=open]>&]:hidden">Show</span>
            <span class="[[data-state=closed]>&]:hidden">Hide</span>
            <ChevronUpIcon class="[[data-state=closed]>&]:rotate-180" />
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent>
          <div class="space-y-2 px-0">
            <p class="px-6">You'll receive tracking information via email once your order ships.</p>
            <img
              src="https://cdn.shadcnstudio.com/ss-assets/components/accordion/image-1.jpg?width=446&format=auto"
              alt="Order tracking"
              class="aspect-video h-64 w-full rounded-b-xl object-cover"
            />
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}

export function CollapsibleNestedMenu() {
  const [menuOpen, setMenuOpen] = createSignal(false)

  return (
    <div class="relative w-56">
      <Button variant="outline" onClick={() => setMenuOpen((o) => !o)} class="w-full justify-between">
        Menu with collapsible
        <ChevronDownIcon class={`size-4 transition-transform ${menuOpen() ? "rotate-180" : ""}`} />
      </Button>
      {menuOpen() && (
        <div class="absolute top-full mt-1 w-full rounded-md border bg-popover p-1 shadow-md z-50">
          <button class="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent">
            <UserIcon class="size-4" />
            Profile
          </button>
          <Collapsible>
            <CollapsibleTrigger class="flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-sm hover:bg-accent">
              <span class="flex items-center gap-2">
                <SettingsIcon class="size-4" />
                Settings
              </span>
              <ChevronRightIcon class="size-4 transition-transform [[data-state='open']>&]:rotate-90" />
            </CollapsibleTrigger>
            <CollapsibleContent class="pl-4">
              {["Account", "Security", "Billing & plans"].map((item) => (
                <button class="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent">
                  <CircleSmallIcon class="size-4" />
                  {item}
                </button>
              ))}
            </CollapsibleContent>
          </Collapsible>
          <Collapsible>
            <CollapsibleTrigger class="flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-sm hover:bg-accent">
              <span class="flex items-center gap-2">
                <UsersIcon class="size-4" />
                Team
              </span>
              <ChevronRightIcon class="size-4 transition-transform [[data-state='open']>&]:rotate-90" />
            </CollapsibleTrigger>
            <CollapsibleContent class="pl-4">
              {["Members", "Invitations", "Roles"].map((item) => (
                <button class="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent">
                  <CircleSmallIcon class="size-4" />
                  {item}
                </button>
              ))}
            </CollapsibleContent>
          </Collapsible>
          <button class="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent">
            <LogOutIcon class="size-4" />
            Log out
          </button>
        </div>
      )}
    </div>
  )
}

export function CollapsibleCheckout() {
  const [openSection, setOpenSection] = createSignal("address")

  const sections = [
    { id: "address", title: "Delivery Address" },
    { id: "delivery", title: "Delivery Options" },
    { id: "payment", title: "Payment" },
  ]

  return (
    <div class="w-full max-w-sm space-y-2">
      {sections.map((section, i) => (
        <Collapsible open={openSection() === section.id} onOpenChange={(open) => open && setOpenSection(section.id)}>
          <CollapsibleTrigger class="flex w-full items-center justify-between rounded-md border px-4 py-3 text-sm font-medium hover:bg-accent">
            <span class="flex items-center gap-2">
              <span class="flex size-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                {i + 1}
              </span>
              {section.title}
            </span>
            <ChevronDownIcon
              class={`size-4 transition-transform ${openSection() === section.id ? "rotate-180" : ""}`}
            />
          </CollapsibleTrigger>
          <CollapsibleContent class="rounded-md border border-t-0 px-4 py-3">
            <p class="text-sm text-muted-foreground">Fill in your {section.title.toLowerCase()} details here.</p>
          </CollapsibleContent>
        </Collapsible>
      ))}
    </div>
  )
}

export function CollapsibleAnimated() {
  return (
    <Collapsible class="flex w-full max-w-[350px] flex-col gap-2">
      <div class="flex items-center justify-between gap-4 px-4">
        <div class="text-sm font-semibold">@peduarte starred 3 repositories</div>
        <CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" />}>
          <ChevronsUpDownIcon class="size-4" />
          <span class="sr-only">Toggle</span>
        </CollapsibleTrigger>
      </div>
      <div class="rounded-md border px-4 py-2 font-mono text-sm">@radix-ui/primitives</div>
      <CollapsibleContent class="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down flex flex-col gap-2 overflow-hidden transition-all duration-300">
        <div class="rounded-md border px-4 py-2 font-mono text-sm">@radix-ui/colors</div>
        <div class="rounded-md border px-4 py-2 font-mono text-sm">@stitches/react</div>
      </CollapsibleContent>
    </Collapsible>
  )
}
