<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface SelectOption {
    value: string
    label: string
    disabled?: boolean
  }

  interface Props {
    options?: SelectOption[]
    value?: string
    placeholder?: string
    disabled?: boolean
    class?: string
    onchange?: (e: Event) => void
    [key: string]: unknown
  }

  let {
    options = [],
    value = $bindable(""),
    placeholder,
    disabled = false,
    class: className,
    onchange,
    ...rest
  }: Props = $props()
</script>

<div class="relative w-full">
  <select
    bind:value
    {disabled}
    {onchange}
    class={cn(
      "flex h-9 w-full appearance-none rounded-md border border-input bg-background px-3 py-1 pr-8 text-sm shadow-sm transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      "disabled:cursor-not-allowed disabled:opacity-50",
      "text-foreground",
      className
    )}
    {...rest}
  >
    {#if placeholder}
      <option value="" disabled selected={!value}>{placeholder}</option>
    {/if}
    {#each options as option}
      <option value={option.value} disabled={option.disabled}>{option.label}</option>
    {/each}
  </select>
  <!-- Chevron icon -->
  <div class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground">
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </div>
</div>
