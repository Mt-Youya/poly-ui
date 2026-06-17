// @ts-nocheck
export const SheetSide = `<script setup lang="ts">
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@polyui/vue/sheet"
import { Button } from "@polyui/vue/button"
</script>

<template>
  <div class="flex flex-col gap-3">
    <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Side</p>
    <div class="flex flex-wrap gap-2">
      <Sheet v-for="side in ['left', 'right', 'top', 'bottom']" :key="side">
        <SheetTrigger as-child>
          <Button variant="outline">{{ side }}</Button>
        </SheetTrigger>
        <SheetContent :side="side">
          <SheetHeader>
            <SheetTitle>Sheet — {{ side }}</SheetTitle>
            <SheetDescription>Slides in from the {{ side }} edge of the screen.</SheetDescription>
          </SheetHeader>
          <div class="py-4 text-sm text-muted-foreground">Place your content here.</div>
          <SheetFooter>
            <SheetClose as-child>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  </div>
</template>`

export const SheetWithForm = `<script setup lang="ts">
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@polyui/vue/sheet"
import { Button } from "@polyui/vue/button"
import { Input } from "@polyui/vue/input"
import { Label } from "@polyui/vue/label"
</script>

<template>
  <div class="flex flex-col gap-3">
    <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">With Form</p>
    <Sheet>
      <SheetTrigger as-child>
        <Button variant="outline">Edit Profile</Button>
      </SheetTrigger>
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
          <SheetClose as-child>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
          <Button>Save changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  </div>
</template>`

export const SheetNoCloseButton = `<script setup lang="ts">
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@polyui/vue/sheet"
import { Button } from "@polyui/vue/button"
</script>

<template>
  <div class="flex flex-col gap-3">
    <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">No Close Button</p>
    <Sheet>
      <SheetTrigger as-child>
        <Button variant="outline">Open (no × button)</Button>
      </SheetTrigger>
      <SheetContent side="right" :show-close-button="false">
        <SheetHeader>
          <SheetTitle>Custom close</SheetTitle>
          <SheetDescription>The built-in close button is hidden. Use the footer button to close.</SheetDescription>
        </SheetHeader>
        <div class="py-4 text-sm text-muted-foreground">This sheet has no top-right × button.</div>
        <SheetFooter>
          <SheetClose as-child>
            <Button class="w-full">Done</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  </div>
</template>`

export const SheetNavigationMenu = `<script setup lang="ts">
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@polyui/vue/sheet"
import { Button } from "@polyui/vue/button"

const items = ["Dashboard", "Projects", "Team", "Reports", "Settings"]
</script>

<template>
  <div class="flex flex-col gap-3">
    <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Navigation Menu</p>
    <Sheet>
      <SheetTrigger as-child>
        <Button variant="outline">Open Menu</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
        </SheetHeader>
        <nav class="flex flex-col gap-1 py-4">
          <SheetClose
            v-for="item in items"
            :key="item"
            as-child
          >
            <button class="flex items-center rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors text-left">
              {{ item }}
            </button>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  </div>
</template>`
