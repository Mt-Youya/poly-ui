export const ScrollAreaBasic = `<script lang="ts">
  import { ScrollArea } from "@polyui/svelte/scroll-area"
  import { Separator } from "@polyui/svelte/separator"

  const tags = Array.from({ length: 50 }, (_, i) => \`Tag \${i + 1}\`)
</script>

<ScrollArea class="h-64 w-56 rounded-xl border border-border">
  <div class="p-4">
    <h4 class="mb-4 text-sm font-semibold">Tags</h4>
    {#each tags as tag, i}
      <div>
        <div class="text-sm py-1">{tag}</div>
        {#if i < tags.length - 1}
          <Separator class="my-1" />
        {/if}
      </div>
    {/each}
  </div>
</ScrollArea>`

export const ScrollAreaHorizontal = `<script lang="ts">
  import { ScrollArea, ScrollBar } from "@polyui/svelte/scroll-area"

  const items = Array.from({ length: 20 }, (_, i) => \`Item \${i + 1}\`)
</script>

<ScrollArea class="w-96 whitespace-nowrap rounded-xl border border-border">
  <div class="flex gap-4 p-4">
    {#each items as item}
      <div class="w-32 shrink-0 rounded-lg bg-muted p-4 text-sm">{item}</div>
    {/each}
  </div>
  <ScrollBar orientation="horizontal" />
</ScrollArea>`
