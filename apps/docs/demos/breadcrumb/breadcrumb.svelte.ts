export const BreadcrumbBasic = `<script lang="ts">
  import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
  } from "@polyui/svelte/breadcrumb"
</script>

<div class="space-y-2">
  <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Basic</p>
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Home</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Documents</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Add Document</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
</div>`

export const BreadcrumbSlashSeparator = `<script lang="ts">
  import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
  } from "@polyui/svelte/breadcrumb"
  import HomeIcon from "lucide-svelte/icons/home"
</script>

<div class="space-y-2">
  <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Slash Separator</p>
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#" class="flex items-center gap-2">
          <HomeIcon class="size-4" />
          Home
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator> / </BreadcrumbSeparator>
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Documents</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator> / </BreadcrumbSeparator>
      <BreadcrumbItem>
        <BreadcrumbPage>Add Document</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
</div>`

export const BreadcrumbIconItems = `<script lang="ts">
  import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
  } from "@polyui/svelte/breadcrumb"
  import HomeIcon from "lucide-svelte/icons/home"
  import FolderIcon from "lucide-svelte/icons/folder"
  import FileIcon from "lucide-svelte/icons/file"
</script>

<div class="space-y-2">
  <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Icon Items</p>
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#">
          <HomeIcon class="size-4" />
          <span class="sr-only">Home</span>
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="#" class="flex items-center gap-2">
          <FolderIcon class="size-4" />
          Documents
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage class="flex items-center gap-2">
          <FileIcon class="inline size-4" />
          Add Document
        </BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
</div>`

export const BreadcrumbDotSeparator = `<script lang="ts">
  import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
  } from "@polyui/svelte/breadcrumb"
</script>

<div class="space-y-2">
  <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Dot Separator</p>
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Home</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator>·</BreadcrumbSeparator>
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Documents</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator>·</BreadcrumbSeparator>
      <BreadcrumbItem>
        <BreadcrumbPage>Add Document</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
</div>`

export const BreadcrumbBadgeStyle = `<script lang="ts">
  import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
  } from "@polyui/svelte/breadcrumb"
  import { Badge } from "@polyui/svelte/badge"
</script>

<div class="space-y-2">
  <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Badge Style</p>
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#">
          <Badge variant="outline" class="text-muted-foreground hover:text-foreground">
            Home
          </Badge>
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="#">
          <Badge variant="outline" class="text-muted-foreground hover:text-foreground">
            Documents
          </Badge>
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>
          <Badge variant="outline" class="border-primary text-primary">
            Add Document
          </Badge>
        </BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
</div>`

export const BreadcrumbWithDropdown = `<script lang="ts">
  import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
  } from "@polyui/svelte/breadcrumb"
  import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@polyui/svelte/dropdown-menu"
  import HomeIcon from "lucide-svelte/icons/home"
  import FolderIcon from "lucide-svelte/icons/folder"
  import FolderOpenIcon from "lucide-svelte/icons/folder-open"
  import ChevronsRightIcon from "lucide-svelte/icons/chevrons-right"

  let open = $state(false)
</script>

<div class="space-y-2">
  <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">With Dropdown</p>
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#">
          <HomeIcon class="size-4" />
          <span class="sr-only">Home</span>
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator>
        <ChevronsRightIcon />
      </BreadcrumbSeparator>
      <BreadcrumbItem class="flex items-center gap-2">
        <DropdownMenu bind:open>
          <DropdownMenuTrigger>
            <button class="flex cursor-pointer items-center gap-1">
              {#if open}
                <FolderOpenIcon class="size-4" />
              {:else}
                <FolderIcon class="size-4" />
              {/if}
              <span class="sr-only">{open ? "Open" : "Close"}</span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Documentation</DropdownMenuItem>
            <DropdownMenuItem>Themes</DropdownMenuItem>
            <DropdownMenuItem>GitHub</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </BreadcrumbItem>
      <BreadcrumbSeparator>
        <ChevronsRightIcon />
      </BreadcrumbSeparator>
      <BreadcrumbItem>
        <BreadcrumbPage>Add Document</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
</div>`

export const BreadcrumbWithEllipsis = `<script lang="ts">
  import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
    BreadcrumbEllipsis,
  } from "@polyui/svelte/breadcrumb"
</script>

<div class="space-y-2">
  <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">With Ellipsis</p>
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Home</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbEllipsis />
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Documents</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Add Document</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
</div>`

export const BreadcrumbOutlineContainer = `<script lang="ts">
  import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
  } from "@polyui/svelte/breadcrumb"
  import HomeIcon from "lucide-svelte/icons/home"
</script>

<div class="space-y-2">
  <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Outline Container</p>
  <Breadcrumb>
    <BreadcrumbList class="h-8 gap-2 rounded-md border px-3 text-sm">
      <BreadcrumbItem>
        <BreadcrumbLink href="#">
          <HomeIcon class="size-4" />
          <span class="sr-only">Home</span>
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Documents</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Add Document</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
</div>`
