<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface CommandItem {
    id: string
    label: string
    description?: string
    icon?: string
    onSelect?: () => void
  }

  interface CommandGroup {
    heading?: string
    items: CommandItem[]
  }

  interface Props {
    groups?: CommandGroup[]
    placeholder?: string
    class?: string
    onClose?: () => void
    [key: string]: unknown
  }

  let {
    groups = [],
    placeholder = "Type a command or search...",
    class: className,
    onClose,
    ...rest
  }: Props = $props()

  let query = $state("")

  const filteredGroups = $derived(
    groups
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (item) =>
            item.label.toLowerCase().includes(query.toLowerCase()) ||
            item.description?.toLowerCase().includes(query.toLowerCase())
        ),
      }))
      .filter((g) => g.items.length > 0)
  )

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === "Escape") onClose?.()
  }
</script>

<div
  class={cn(
    "flex w-full max-w-lg flex-col overflow-hidden rounded-xl border border-border bg-popover shadow-lg",
    className
  )}
  role="dialog"
  aria-label="Command palette"
  onkeydown={handleKeydown}
  {...rest}
>
  <!-- Search input -->
  <div class="flex items-center border-b border-border px-3">
    <span class="mr-2 text-muted-foreground" aria-hidden="true">⌘</span>
    <input
      type="text"
      bind:value={query}
      {placeholder}
      class="flex h-11 w-full bg-transparent py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground"
      autofocus
    />
  </div>

  <!-- Results -->
  <div class="max-h-80 overflow-y-auto p-1">
    {#if filteredGroups.length === 0}
      <p class="py-6 text-center text-sm text-muted-foreground">No results found.</p>
    {:else}
      {#each filteredGroups as group}
        {#if group.heading}
          <p class="px-2 py-1.5 text-xs font-medium text-muted-foreground">{group.heading}</p>
        {/if}
        {#each group.items as item}
          <button
            type="button"
            onclick={() => item.onSelect?.()}
            class="flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-sm text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            {#if item.icon}
              <span class="text-muted-foreground">{item.icon}</span>
            {/if}
            <span class="font-medium">{item.label}</span>
            {#if item.description}
              <span class="ml-auto text-xs text-muted-foreground">{item.description}</span>
            {/if}
          </button>
        {/each}
      {/each}
    {/if}
  </div>
</div>
