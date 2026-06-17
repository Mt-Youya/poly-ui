"use client"
import { ScrollArea, ScrollBar } from "@polyui/react/scroll-area"
import { Separator } from "@polyui/react/separator"

export function ScrollAreaBasic() {
  const tags = Array.from({ length: 50 }, (_, i) => `Tag ${i + 1}`)
  return (
    <ScrollArea className="h-64 w-56 rounded-xl border border-border">
      <div className="p-4">
        <h4 className="mb-4 text-sm font-semibold">Tags</h4>
        {tags.map((tag, i) => (
          <div key={tag}>
            <div className="text-sm py-1">{tag}</div>
            {i < tags.length - 1 && <Separator className="my-1" />}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

export function ScrollAreaHorizontal() {
  const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`)
  return (
    <ScrollArea className="w-96 whitespace-nowrap rounded-xl border border-border">
      <div className="flex gap-4 p-4">
        {items.map((item) => (
          <div key={item} className="w-32 shrink-0 rounded-lg bg-muted p-4 text-sm">
            {item}
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
