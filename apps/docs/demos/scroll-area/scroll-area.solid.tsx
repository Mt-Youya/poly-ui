// @ts-nocheck
import { For } from "solid-js"
import { ScrollArea, ScrollBar } from "@polyui/solid/scroll-area"
import { Separator } from "@polyui/solid/separator"

export function ScrollAreaBasic() {
  const tags = Array.from({ length: 50 }, (_, i) => `Tag ${i + 1}`)
  return (
    <ScrollArea class="h-64 w-56 rounded-xl border border-border">
      <div class="p-4">
        <h4 class="mb-4 text-sm font-semibold">Tags</h4>
        <For each={tags}>
          {(tag, i) => (
            <div>
              <div class="text-sm py-1">{tag}</div>
              {i() < tags.length - 1 && <Separator class="my-1" />}
            </div>
          )}
        </For>
      </div>
    </ScrollArea>
  )
}

export function ScrollAreaHorizontal() {
  const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`)
  return (
    <ScrollArea class="w-96 whitespace-nowrap rounded-xl border border-border">
      <div class="flex gap-4 p-4">
        <For each={items}>{(item) => <div class="w-32 shrink-0 rounded-lg bg-muted p-4 text-sm">{item}</div>}</For>
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
