// @ts-nocheck — Vue TSX, docs display only
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@polyui/vue/carousel"

export function CarouselBasic() {
  const items = ["Slide 1", "Slide 2", "Slide 3", "Slide 4", "Slide 5"]

  return (
    <Carousel class="w-72">
      <CarouselContent>
        {items.map((item, index) => (
          <CarouselItem key={index}>
            <div class="flex aspect-square items-center justify-center rounded-xl border border-border bg-muted text-lg font-semibold">
              {item}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}

export function CarouselMultiple() {
  const items = ["Slide 1", "Slide 2", "Slide 3", "Slide 4", "Slide 5"]

  return (
    <Carousel class="w-full max-w-sm">
      <CarouselContent class="-ml-4">
        {items.map((item, index) => (
          <CarouselItem key={index} class="pl-4 basis-1/3">
            <div class="flex aspect-square items-center justify-center rounded-xl border border-border bg-muted text-lg font-semibold">
              {item}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
