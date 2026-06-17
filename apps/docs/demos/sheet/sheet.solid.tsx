// @ts-nocheck
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@polyui/solid/sheet"
import { Button } from "@polyui/solid/button"
import { Input } from "@polyui/solid/input"
import { Label } from "@polyui/solid/label"

export function SheetSide() {
  return (
    <div class="flex flex-col gap-3">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Side</p>
      <div class="flex flex-wrap gap-2">
        {(["left", "right", "top", "bottom"] as const).map((side) => (
          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>{side}</SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle>Sheet — {side}</SheetTitle>
                <SheetDescription>Slides in from the {side} edge of the screen.</SheetDescription>
              </SheetHeader>
              <div class="py-4 text-sm text-muted-foreground">Place your content here.</div>
              <SheetFooter>
                <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        ))}
      </div>
    </div>
  )
}

export function SheetWithForm() {
  return (
    <div class="flex flex-col gap-3">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">With Form</p>
      <Sheet>
        <SheetTrigger render={<Button variant="outline">Edit Profile</Button>} />
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Edit Profile</SheetTitle>
            <SheetDescription>Update your profile information. Click save when done.</SheetDescription>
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
            <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
            <Button>Save changes</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export function SheetNoCloseButton() {
  return (
    <div class="flex flex-col gap-3">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">No Close Button</p>
      <Sheet>
        <SheetTrigger render={<Button variant="outline">Open (no × button)</Button>} />
        <SheetContent side="right" showCloseButton={false}>
          <SheetHeader>
            <SheetTitle>Custom close</SheetTitle>
            <SheetDescription>The built-in close button is hidden. Use the footer button to close.</SheetDescription>
          </SheetHeader>
          <div class="py-4 text-sm text-muted-foreground">This sheet has no top-right × button.</div>
          <SheetFooter>
            <SheetClose render={<Button class="w-full" />}>Done</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export function SheetNavigationMenu() {
  return (
    <div class="flex flex-col gap-3">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Navigation Menu</p>
      <Sheet>
        <SheetTrigger render={<Button variant="outline">Open Menu</Button>} />
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader>
          <nav class="flex flex-col gap-1 py-4">
            {["Dashboard", "Projects", "Team", "Reports", "Settings"].map((item) => (
              <SheetClose
                render={
                  <button class="flex items-center rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors text-left" />
                }
              >
                {item}
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  )
}
