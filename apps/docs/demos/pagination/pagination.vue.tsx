// @ts-nocheck — Vue TSX，仅供 ?raw 代码展示，不在 Next.js React 环境中运行
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@polyui/vue/pagination"
import { buttonVariants } from "@polyui/vue/button"
import { cn } from "@polyui/core/lib/utils"
import { ChevronFirstIcon, ChevronLastIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-vue-next"

const pages = [1, 2, 3]

export function PaginationBasic() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Basic</p>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function PaginationWithEllipsis() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">With Ellipsis</p>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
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
      </Pagination>
    </div>
  )
}

export function PaginationIconArrows() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Icon Arrows</p>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink href="#" aria-label="Go to previous page" size="icon">
              <ChevronLeftIcon class="size-4" />
            </PaginationLink>
          </PaginationItem>
          {pages.map((page) => (
            <PaginationItem key={page}>
              <PaginationLink href="#" isActive={page === 2}>
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationLink href="#" aria-label="Go to next page" size="icon">
              <ChevronRightIcon class="size-4" />
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function PaginationPrimaryActive() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Primary Active</p>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          {pages.map((page) => (
            <PaginationItem key={page}>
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
          ))}
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function PaginationSecondaryActive() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Secondary Active</p>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          {pages.map((page) => (
            <PaginationItem key={page}>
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
          ))}
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function PaginationBordered() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Bordered</p>
      <Pagination>
        <PaginationContent class="gap-0 divide-x overflow-hidden rounded-lg border">
          <PaginationItem>
            <PaginationPrevious href="#" class="rounded-none" />
          </PaginationItem>
          {pages.map((page) => (
            <PaginationItem key={page}>
              <PaginationLink
                href={`#${page}`}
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
          ))}
          <PaginationItem>
            <PaginationNext href="#" class="rounded-none" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function PaginationRounded() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Rounded</p>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" class="rounded-full" />
          </PaginationItem>
          {pages.map((page) => (
            <PaginationItem key={page}>
              <PaginationLink href={`#${page}`} isActive={page === 2} class="rounded-full">
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext href="#" class="rounded-full" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function PaginationEllipsisTooltip() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Ellipsis with Tooltip</p>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function PaginationUnderlineActive() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Underline Active</p>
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
            <PaginationLink href="#" class="rounded-none">
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" class="rounded-none">
              3
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" class="rounded-none" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function PaginationCard() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Card Pagination</p>
      <Pagination>
        <PaginationContent class="rounded-md border p-1 shadow-xs">
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function PaginationNumberless() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Numberless</p>
      <Pagination>
        <PaginationContent class="w-full justify-between">
          <PaginationItem>
            <PaginationPrevious href="#" class="border" />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" class="border" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function PaginationNumberlessText() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Numberless with Text</p>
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
      </Pagination>
    </div>
  )
}

export function PaginationMini() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Mini Pagination</p>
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
      </Pagination>
    </div>
  )
}

export function PaginationPageSelect() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">With Page Select</p>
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
    </div>
  )
}

export function PaginationTable() {
  return (
    <div class="space-y-2">
      <p class="text-xs font-mono text-muted-foreground uppercase tracking-widest">Table Pagination</p>
      <div class="flex w-full flex-wrap items-center justify-between gap-6 max-sm:justify-center">
        <div class="text-muted-foreground flex grow items-center justify-end whitespace-nowrap max-sm:justify-center">
          <p class="text-muted-foreground text-sm whitespace-nowrap" aria-live="polite">
            Showing <span class="text-foreground">1</span> to <span class="text-foreground">10</span> of{" "}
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
            {pages.map((page) => (
              <PaginationItem key={page}>
                <PaginationLink href={`#${page}`} isActive={page === 2} class="rounded-full">
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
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
      </div>
    </div>
  )
}
