/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const SheetSide = `<script lang="ts">
  import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetFooter,
    SheetClose,
  } from "@polyui/svelte/sheet"
  import { Button } from "@polyui/svelte/button"

  const sides = ["left", "right", "top", "bottom"] as const
</script>

<div class="flex flex-wrap gap-2">
  {#each sides as side}
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">{side}</Button>
      </SheetTrigger>
      <SheetContent {side}>
        <SheetHeader>
          <SheetTitle>Sheet — {side}</SheetTitle>
          <SheetDescription>
            Slides in from the {side} edge of the screen.
          </SheetDescription>
        </SheetHeader>
        <div class="py-4 text-sm text-muted-foreground">
          Place your content here.
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  {/each}
</div>`

export const SheetWithForm = `<script lang="ts">
  import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetFooter,
    SheetClose,
  } from "@polyui/svelte/sheet"
  import { Button } from "@polyui/svelte/button"
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">Edit Profile</Button>
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Edit Profile</SheetTitle>
      <SheetDescription>
        Update your profile information. Click save when done.
      </SheetDescription>
    </SheetHeader>
    <div class="flex flex-col gap-4 py-4">
      <div class="flex flex-col gap-1.5">
        <Label for="sheet-name">Name</Label>
        <Input id="sheet-name" placeholder="Sarah Chen" />
      </div>
      <div class="flex flex-col gap-1.5">
        <Label for="sheet-email">Email</Label>
        <Input id="sheet-email" type="email" placeholder="sarah@example.com" />
      </div>
      <div class="flex flex-col gap-1.5">
        <Label for="sheet-username">Username</Label>
        <Input id="sheet-username" placeholder="@sarah" />
      </div>
    </div>
    <SheetFooter>
      <SheetClose asChild>
        <Button variant="outline">Cancel</Button>
      </SheetClose>
      <Button>Save changes</Button>
    </SheetFooter>
  </SheetContent>
</Sheet>`

export const SheetNoCloseButton = `<script lang="ts">
  import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetFooter,
    SheetClose,
  } from "@polyui/svelte/sheet"
  import { Button } from "@polyui/svelte/button"
</script>

<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">Open (no × button)</Button>
  </SheetTrigger>
  <SheetContent side="right" showCloseButton={false}>
    <SheetHeader>
      <SheetTitle>Custom close</SheetTitle>
      <SheetDescription>
        The built-in close button is hidden. Use the footer button to close.
      </SheetDescription>
    </SheetHeader>
    <div class="py-4 text-sm text-muted-foreground">
      This sheet has no top-right × button.
    </div>
    <SheetFooter>
      <SheetClose asChild>
        <Button class="w-full">Done</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`

export const SheetNavigationMenu = `<script lang="ts">
  import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetClose,
  } from "@polyui/svelte/sheet"
  import { Button } from "@polyui/svelte/button"

  const items = ["Dashboard", "Projects", "Team", "Reports", "Settings"]
</script>

<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">Open Menu</Button>
  </SheetTrigger>
  <SheetContent side="left">
    <SheetHeader>
      <SheetTitle>Navigation</SheetTitle>
    </SheetHeader>
    <nav class="flex flex-col gap-1 py-4">
      {#each items as item}
        <SheetClose asChild>
          <button class="flex items-center rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors text-left">
            {item}
          </button>
        </SheetClose>
      {/each}
    </nav>
  </SheetContent>
</Sheet>`
