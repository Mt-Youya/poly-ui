<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Column<T = Record<string, unknown>> {
    key: string
    header: string
    accessor?: (row: T) => unknown
    class?: string
  }

  interface Props<T = Record<string, unknown>> {
    columns?: Column<T>[]
    rows?: T[]
    caption?: string
    striped?: boolean
    hoverable?: boolean
    stickyHeader?: boolean
    class?: string
    [key: string]: unknown
  }

  let {
    columns = [],
    rows = [],
    caption,
    striped = false,
    hoverable = true,
    stickyHeader = false,
    class: className,
    ...rest
  }: Props = $props()

  function getCellValue(row: Record<string, unknown>, col: Column): unknown {
    if (col.accessor) return col.accessor(row)
    return row[col.key]
  }
</script>

<div class={cn("w-full overflow-auto rounded-md border border-border", className)}>
  <table
    class="w-full caption-bottom text-sm"
    {...rest}
  >
    {#if caption}
      <caption class="mt-4 text-sm text-muted-foreground">{caption}</caption>
    {/if}
    <thead class={cn(stickyHeader && "sticky top-0 z-10 bg-background")}>
      <tr class="border-b border-border">
        {#each columns as col}
          <th
            class={cn(
              "h-10 px-4 text-left align-middle font-medium text-muted-foreground",
              col.class
            )}
          >
            {col.header}
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as row, i}
        <tr
          class={cn(
            "border-b border-border transition-colors last:border-0",
            striped && i % 2 === 1 && "bg-muted/30",
            hoverable && "hover:bg-muted/50"
          )}
        >
          {#each columns as col}
            <td class={cn("px-4 py-3 align-middle text-foreground", col.class)}>
              {getCellValue(row, col)}
            </td>
          {/each}
        </tr>
      {/each}
      {#if rows.length === 0}
        <tr>
          <td
            colspan={columns.length}
            class="px-4 py-8 text-center text-sm text-muted-foreground"
          >
            No data available.
          </td>
        </tr>
      {/if}
    </tbody>
  </table>
</div>
