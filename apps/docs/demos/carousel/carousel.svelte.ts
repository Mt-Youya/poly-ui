/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const CarouselBasic = `<script lang="ts">
  import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
  } from "@polyui/svelte/carousel"

  const items = ["Slide 1", "Slide 2", "Slide 3", "Slide 4", "Slide 5"]
</script>

<Carousel class="w-72">
  <CarouselContent>
    {#each items as item, index}
      <CarouselItem>
        <div class="flex aspect-square items-center justify-center rounded-xl border border-border bg-muted text-lg font-semibold">
          {item}
        </div>
      </CarouselItem>
    {/each}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`

export const CarouselMultiple = `<script lang="ts">
  import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
  } from "@polyui/svelte/carousel"

  const items = ["Slide 1", "Slide 2", "Slide 3", "Slide 4", "Slide 5"]
</script>

<Carousel class="w-full max-w-sm">
  <CarouselContent class="-ml-4">
    {#each items as item, index}
      <CarouselItem class="pl-4 basis-1/3">
        <div class="flex aspect-square items-center justify-center rounded-xl border border-border bg-muted text-lg font-semibold">
          {item}
        </div>
      </CarouselItem>
    {/each}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`
