export const DrawerBasicDemo = `<script lang="ts">
  import {
    Drawer,
    DrawerTrigger,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerDescription,
    DrawerFooter,
    DrawerClose,
  } from "@polyui/svelte/drawer"
  import { Button } from "@polyui/svelte/button"
</script>
<div class="flex flex-wrap gap-3">
  <Drawer>
    <DrawerTrigger>
      <Button variant="outline">Open Drawer</Button>
    </DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>Edit Profile</DrawerTitle>
        <DrawerDescription>Make changes to your profile here. Click save when you're done.</DrawerDescription>
      </DrawerHeader>
      <DrawerFooter>
        <Button>Save Changes</Button>
        <DrawerClose>
          <Button variant="outline">Cancel</Button>
        </DrawerClose>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>
</div>`

export const DrawerDirections = `<script lang="ts">
  import {
    Drawer,
    DrawerTrigger,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerDescription,
    DrawerFooter,
    DrawerClose,
  } from "@polyui/svelte/drawer"
  import { Button } from "@polyui/svelte/button"
</script>
<div class="flex flex-wrap gap-3">
  <Drawer>
    <DrawerTrigger>
      <Button variant="outline">Open Drawer</Button>
    </DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>Edit Profile</DrawerTitle>
        <DrawerDescription>Make changes to your profile here. Click save when you're done.</DrawerDescription>
      </DrawerHeader>
      <DrawerFooter>
        <Button>Save Changes</Button>
        <DrawerClose>
          <Button variant="outline">Cancel</Button>
        </DrawerClose>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>

  <Drawer direction="right">
    <DrawerTrigger>
      <Button variant="outline">Open Right</Button>
    </DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>Edit Profile</DrawerTitle>
        <DrawerDescription>Make changes to your profile here. Click save when you're done.</DrawerDescription>
      </DrawerHeader>
      <DrawerFooter>
        <Button>Save Changes</Button>
        <DrawerClose>
          <Button variant="outline">Cancel</Button>
        </DrawerClose>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>

  <Drawer direction="top">
    <DrawerTrigger>
      <Button variant="outline">Open Top</Button>
    </DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>Edit Profile</DrawerTitle>
        <DrawerDescription>Make changes to your profile here. Click save when you're done.</DrawerDescription>
      </DrawerHeader>
      <DrawerFooter>
        <Button>Save Changes</Button>
        <DrawerClose>
          <Button variant="outline">Cancel</Button>
        </DrawerClose>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>

  <Drawer direction="left">
    <DrawerTrigger>
      <Button variant="outline">Open Left</Button>
    </DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>Edit Profile</DrawerTitle>
        <DrawerDescription>Make changes to your profile here. Click save when you're done.</DrawerDescription>
      </DrawerHeader>
      <DrawerFooter>
        <Button>Save Changes</Button>
        <DrawerClose>
          <Button variant="outline">Cancel</Button>
        </DrawerClose>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>
</div>`
