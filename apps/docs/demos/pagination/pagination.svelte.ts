/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const PaginationBasic = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
  } from "@polyui/svelte/pagination"
</script>

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" isActive>2</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">3</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationWithEllipsis = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
    PaginationEllipsis,
  } from "@polyui/svelte/pagination"
</script>

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" isActive>2</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">3</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">10</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationRounded = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
  } from "@polyui/svelte/pagination"
</script>

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" class="rounded-full" />
    </PaginationItem>
    {#each [1, 2, 3] as page}
      <PaginationItem>
        <PaginationLink href="#{page}" isActive={page === 2} class="rounded-full">
          {page}
        </PaginationLink>
      </PaginationItem>
    {/each}
    <PaginationItem>
      <PaginationNext href="#" class="rounded-full" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationNumberless = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationPrevious,
    PaginationNext,
  } from "@polyui/svelte/pagination"
</script>

<Pagination>
  <PaginationContent class="w-full justify-between">
    <PaginationItem>
      <PaginationPrevious href="#" class="border" />
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" class="border" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationNumberlessText = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationPrevious,
    PaginationNext,
  } from "@polyui/svelte/pagination"
</script>

<Pagination>
  <PaginationContent class="w-full justify-between">
    <PaginationItem>
      <PaginationPrevious href="#" class="border" />
    </PaginationItem>
    <PaginationItem>
      <p class="text-muted-foreground text-sm" aria-live="polite">
        Page <span class="text-foreground">2</span> of <span class="text-foreground">5</span>
      </p>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" class="border" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationIconArrows = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
  } from "@polyui/svelte/pagination"
  import { ChevronLeftIcon, ChevronRightIcon } from "lucide-svelte"
</script>

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationLink href="#" aria-label="Go to previous page" size="icon">
        <ChevronLeftIcon class="size-4" />
      </PaginationLink>
    </PaginationItem>
    {#each [1, 2, 3] as page}
      <PaginationItem>
        <PaginationLink href="#" isActive={page === 2}>
          {page}
        </PaginationLink>
      </PaginationItem>
    {/each}
    <PaginationItem>
      <PaginationLink href="#" aria-label="Go to next page" size="icon">
        <ChevronRightIcon class="size-4" />
      </PaginationLink>
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationPrimaryActive = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
  } from "@polyui/svelte/pagination"
  import { buttonVariants } from "@polyui/svelte/button"
  import { cn } from "@polyui/core/lib/utils"
</script>

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    {#each [1, 2, 3] as page}
      <PaginationItem>
        <PaginationLink
          href="#"
          isActive={page === 2}
          class={cn(
            page === 2 &&
              buttonVariants({ variant: "default", size: "icon" }) +
                " hover:!text-primary-foreground dark:bg-primary dark:text-primary-foreground"
          )}
        >
          {page}
        </PaginationLink>
      </PaginationItem>
    {/each}
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationSecondaryActive = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
  } from "@polyui/svelte/pagination"
  import { buttonVariants } from "@polyui/svelte/button"
  import { cn } from "@polyui/core/lib/utils"
</script>

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    {#each [1, 2, 3] as page}
      <PaginationItem>
        <PaginationLink
          href="#"
          isActive={page === 2}
          class={cn(
            page === 2 &&
              "hover:!text-secondary-foreground !border-none !shadow-none " +
                buttonVariants({ variant: "secondary", size: "icon" })
          )}
        >
          {page}
        </PaginationLink>
      </PaginationItem>
    {/each}
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationBordered = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
  } from "@polyui/svelte/pagination"
  import { buttonVariants } from "@polyui/svelte/button"
  import { cn } from "@polyui/core/lib/utils"
</script>

<Pagination>
  <PaginationContent class="gap-0 divide-x overflow-hidden rounded-lg border">
    <PaginationItem>
      <PaginationPrevious href="#" class="rounded-none" />
    </PaginationItem>
    {#each [1, 2, 3] as page}
      <PaginationItem>
        <PaginationLink
          href="#{page}"
          isActive={page === 2}
          class={cn(
            "rounded-none border-none",
            page === 2 &&
              buttonVariants({ variant: "default" }) +
                " hover:!text-primary-foreground dark:bg-primary dark:text-primary-foreground"
          )}
        >
          {page}
        </PaginationLink>
      </PaginationItem>
    {/each}
    <PaginationItem>
      <PaginationNext href="#" class="rounded-none" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationEllipsisTooltip = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
    PaginationEllipsis,
  } from "@polyui/svelte/pagination"
</script>

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" isActive>2</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationUnderlineActive = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
  } from "@polyui/svelte/pagination"
</script>

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" class="rounded-none" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink
        href="#"
        isActive
        class="border-primary! rounded-none border-0 border-b-2 bg-transparent! !shadow-none"
      >
        1
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" class="rounded-none">2</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" class="rounded-none">3</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" class="rounded-none" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationCard = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
  } from "@polyui/svelte/pagination"
</script>

<Pagination>
  <PaginationContent class="rounded-md border p-1 shadow-xs">
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" isActive>2</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">3</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationMini = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
  } from "@polyui/svelte/pagination"
  import { ChevronLeftIcon, ChevronRightIcon } from "lucide-svelte"
</script>

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationLink href="#" aria-label="Go to previous page" size="icon">
        <ChevronLeftIcon class="size-4" />
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <p class="text-muted-foreground text-sm" aria-live="polite">
        Page <span class="text-foreground">2</span> of <span class="text-foreground">5</span>
      </p>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" aria-label="Go to next page" size="icon">
        <ChevronRightIcon class="size-4" />
      </PaginationLink>
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationPageSelect = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
  } from "@polyui/svelte/pagination"
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { ChevronFirstIcon, ChevronLastIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-svelte"

  let page = $state("1")
</script>

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationLink href="#" aria-label="Go to first page" size="icon" class="rounded-full">
        <ChevronFirstIcon class="size-4" />
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" aria-label="Go to previous page" size="icon" class="rounded-full">
        <ChevronLeftIcon class="size-4" />
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <Select bind:value={page} aria-label="Select page">
        <SelectTrigger class="w-fit whitespace-nowrap">
          <SelectValue placeholder="Select page" />
        </SelectTrigger>
        <SelectContent>
          {#each Array.from({ length: 10 }, (_, i) => String(i + 1)) as p}
            <SelectItem value={p}>Page {p}</SelectItem>
          {/each}
        </SelectContent>
      </Select>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" aria-label="Go to next page" size="icon" class="rounded-full">
        <ChevronRightIcon class="size-4" />
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" aria-label="Go to last page" size="icon" class="rounded-full">
        <ChevronLastIcon class="size-4" />
      </PaginationLink>
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export const PaginationTable = `<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationEllipsis,
  } from "@polyui/svelte/pagination"
  import { Label } from "@polyui/svelte/label"
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { ChevronFirstIcon, ChevronLastIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-svelte"

  let rowsPerPage = $state("10")
</script>

<div class="flex w-full flex-wrap items-center justify-between gap-6 max-sm:justify-center">
  <div class="flex shrink-0 items-center gap-3">
    <Label for="rows-per-page">Rows per page</Label>
    <Select bind:value={rowsPerPage}>
      <SelectTrigger id="rows-per-page" class="w-fit whitespace-nowrap">
        <SelectValue placeholder="Select number of results" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="10">10</SelectItem>
        <SelectItem value="25">25</SelectItem>
        <SelectItem value="50">50</SelectItem>
      </SelectContent>
    </Select>
  </div>
  <div class="text-muted-foreground flex grow items-center justify-end whitespace-nowrap max-sm:justify-center">
    <p class="text-muted-foreground text-sm whitespace-nowrap" aria-live="polite">
      Showing <span class="text-foreground">1</span> to <span class="text-foreground">10</span> of
      <span class="text-foreground">100</span> products
    </p>
  </div>
  <Pagination class="w-fit max-sm:mx-0">
    <PaginationContent>
      <PaginationItem>
        <PaginationLink href="#" aria-label="Go to first page" size="icon" class="rounded-full">
          <ChevronFirstIcon class="size-4" />
        </PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href="#" aria-label="Go to previous page" size="icon" class="rounded-full">
          <ChevronLeftIcon class="size-4" />
        </PaginationLink>
      </PaginationItem>
      {#each [1, 2, 3] as page}
        <PaginationItem>
          <PaginationLink href="#{page}" isActive={page === 2} class="rounded-full">
            {page}
          </PaginationLink>
        </PaginationItem>
      {/each}
      <PaginationItem>
        <PaginationEllipsis />
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href="#" aria-label="Go to next page" size="icon" class="rounded-full">
          <ChevronRightIcon class="size-4" />
        </PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href="#" aria-label="Go to last page" size="icon" class="rounded-full">
          <ChevronLastIcon class="size-4" />
        </PaginationLink>
      </PaginationItem>
    </PaginationContent>
  </Pagination>
</div>`
