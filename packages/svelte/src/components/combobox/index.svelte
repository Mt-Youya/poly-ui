<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface ComboboxOption {
    value: string
    label: string
  }

  interface Props {
    options?: ComboboxOption[]
    value?: string
    placeholder?: string
    class?: string
    onSelect?: (value: string) => void
    [key: string]: unknown
  }

  let {
    options = [],
    value = $bindable(""),
    placeholder = "Search...",
    class: className,
    onSelect,
    ...rest
  }: Props = $props()

  let query = $state("")
  let open = $state(false)
  let inputEl = $state<HTMLInputElement | null>(null)

  const filtered = $derived(
    options.filter((o) =>
      o.label.toLowerCase().includes(query.toLowerCase())
    )
  )

  const selectedLabel = $derived(
    options.find((o) => o.value === value)?.label ?? ""
  )

  function select(option: ComboboxOption) {
    value = option.value
    query = ""
    open = false
    onSelect?.(option.value)
  }

  function handleInput(e: Event) {
    query = (e.target as HTMLInputElement).value
    open = true
  }

  function handleFocus() {
    open = true
  }

  function handleBlur() {
    setTimeout(() => { open = false }, 150)
  }
</script>

<div class={cn("relative w-full", className)} {...rest}>
  <input
    bind:this={inputEl}
    type="text"
    value={open ? query : selectedLabel}
    oninput={handleInput}
    onfocus={handleFocus}
    onblur={handleBlur}
    {placeholder}
    autocomplete="off"
    class="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
  />
  {#if open && filtered.length > 0}
    <ul
      role="listbox"
      class="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-border bg-popover py-1 shadow-md"
    >
      {#each filtered as option}
        <li
          role="option"
          aria-selected={option.value === value}
          onmousedown={() => select(option)}
          class={cn(
            "cursor-pointer px-3 py-2 text-sm text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
            option.value === value && "bg-accent text-accent-foreground font-medium"
          )}
        >
          {option.label}
        </li>
      {/each}
    </ul>
  {/if}
</div>
