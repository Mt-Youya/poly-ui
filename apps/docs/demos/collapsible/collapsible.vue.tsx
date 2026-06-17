// @ts-nocheck — Vue TSX, docs display only
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@polyui/vue/collapsible"
import { Button } from "@polyui/vue/button"
import { Checkbox } from "@polyui/vue/checkbox"
import { Label } from "@polyui/vue/label"
import {
  ChevronRightIcon,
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
} from "lucide-vue-next"

export function CollapsibleBasic() {
  return (
    <Collapsible class="flex w-full max-w-[350px] flex-col gap-2">
      <div class="flex items-center justify-between gap-4 px-4">
        <div class="text-sm font-semibold">@peduarte starred 3 repositories</div>
        <CollapsibleTrigger as-child>
          <Button variant="ghost" size="icon-sm" aria-label="Toggle">
            <span class="sr-only">Toggle</span>
          </Button>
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
  type FileTreeItem = { name: string } & (
    | { type: "file"; children?: never }
    | { type: "folder"; children: FileTreeItem[] }
  )

  const fileTree: FileTreeItem[] = [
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

  return (
    <div class="flex w-full max-w-48 flex-col gap-2">
      {fileTree.map((item) =>
        item.type === "folder" ? (
          <Collapsible key={item.name} class="flex flex-col gap-1.5">
            <CollapsibleTrigger class="flex items-center gap-2 rounded-md p-1 outline-none">
              <span class="text-sm">{item.name}</span>
            </CollapsibleTrigger>
          </Collapsible>
        ) : (
          <div key={item.name} class="flex items-center gap-2 rounded-md p-1 outline-none pl-7">
            <span class="text-muted-foreground text-sm">{item.name}</span>
          </div>
        )
      )}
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
          <li key={task.name} class="flex items-start gap-4">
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
            <li key={task.name} class="flex items-start gap-4">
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
      <CollapsibleTrigger as-child>
        <Button variant="outline" size="sm">
          Show more / less
        </Button>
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
        <Collapsible key={user.name}>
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
            <div key={range} class="flex items-center gap-2">
              <Checkbox id={`price-${range}`} />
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
            <div key={brand} class="flex items-center gap-2">
              <Checkbox id={`brand-${brand}`} defaultChecked={brand === "Apple"} />
              <Label for={`brand-${brand}`}>{brand}</Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}

export function CollapsibleFAQ() {
  return (
    <div class="w-full max-w-sm space-y-4">
      <div class="space-y-2">
        <p class="font-medium">How can I track my order?</p>
        <Collapsible defaultOpen class="space-y-2">
          <CollapsibleContent>
            <p class="text-sm">
              To track your order, simply log in to your account and navigate to the order history section. You'll find
              detailed information about your order status and tracking number there.
            </p>
          </CollapsibleContent>
          <CollapsibleTrigger>
            <span class="text-muted-foreground text-sm underline">Toggle answer</span>
          </CollapsibleTrigger>
        </Collapsible>
      </div>
      <div class="space-y-2">
        <p class="font-medium">Can I cancel my order?</p>
        <Collapsible class="space-y-2">
          <CollapsibleContent>
            <p class="text-sm">
              Scheduled delivery orders can be cancelled 72 hours prior to your selected delivery date for a full
              refund.
            </p>
          </CollapsibleContent>
          <CollapsibleTrigger>
            <span class="text-muted-foreground text-sm underline">Toggle answer</span>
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
          <CollapsibleTrigger as-child>
            <Button variant="outline" size="sm">
              <span class="[[data-state=open]>&]:hidden">Show</span>
              <span class="[[data-state=closed]>&]:hidden">Hide</span>
              <ChevronUpIcon class="[[data-state=closed]>&]:rotate-180" />
            </Button>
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
  return (
    <div class="relative w-56">
      <div class="rounded-md border bg-popover p-1 shadow-md">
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
              <button key={item} class="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent">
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
              <button key={item} class="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent">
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
    </div>
  )
}

export function CollapsibleCheckout() {
  const sections = [
    { id: "address", title: "Delivery Address" },
    { id: "delivery", title: "Delivery Options" },
    { id: "payment", title: "Payment" },
  ]

  return (
    <div class="w-full max-w-sm space-y-2">
      {sections.map((section, i) => (
        <Collapsible key={section.id} defaultOpen={i === 0}>
          <CollapsibleTrigger class="flex w-full items-center justify-between rounded-md border px-4 py-3 text-sm font-medium hover:bg-accent">
            <span class="flex items-center gap-2">
              <span class="flex size-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                {i + 1}
              </span>
              {section.title}
            </span>
            <ChevronDownIcon class="size-4 transition-transform [[data-state=open]>&]:rotate-180" />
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
        <CollapsibleTrigger as-child>
          <Button variant="ghost" size="icon-sm" aria-label="Toggle" />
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
