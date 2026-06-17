<script lang="ts">
  import { Select } from "bits-ui"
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
    onValueChange?: (value: string) => void
    [key: string]: unknown
  }

  let {
    options = [],
    value = $bindable(""),
    placeholder = "Select an option...",
    disabled = false,
    class: className,
    onValueChange,
    ...rest
  }: Props = $props()

  const selectedLabel = $derived(
    options.find((o) => o.value === value)?.label ?? placeholder
  )
</script>

<Select.Root
  type="single"
  bind:value
  onValueChange={onValueChange}
  {disabled}
  {...rest}
>
  <Select.Trigger
    class={cn(
      "flex h-9 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      "disabled:cursor-not-allowed disabled:opacity-50",
      !value && "text-muted-foreground",
      className
    )}
  >
    <span class="truncate">{selectedLabel}</span>
    <svg
      class="ml-2 h-4 w-4 shrink-0 text-muted-foreground"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="m7 15 5 5 5-5" />
      <path d="m7 9 5-5 5 5" />
    </svg>
  </Select.Trigger>
  <Select.Portal>
    <Select.Content
      class="z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
      sideOffset={4}
    >
      <Select.Viewport class="p-1">
        {#each options as option}
          <Select.Item
            value={option.value}
            label={option.label}
            disabled={option.disabled}
            class={cn(
              "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none",
              "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
              "data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
            )}
          >
            <Select.ItemIndicator class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6 9 17l-5-5"/>
              </svg>
            </Select.ItemIndicator>
            {option.label}
          </Select.Item>
        {/each}
      </Select.Viewport>
    </Select.Content>
  </Select.Portal>
</Select.Root>
