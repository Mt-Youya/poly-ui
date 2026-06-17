<script lang="ts">
  import { RadioGroup } from "bits-ui"
  import { cn } from "@polyui/core/lib/utils"

  interface RadioOption {
    value: string
    label: string
    disabled?: boolean
  }

  interface Props {
    options?: RadioOption[]
    value?: string
    orientation?: "horizontal" | "vertical"
    class?: string
    onValueChange?: (value: string) => void
    [key: string]: unknown
  }

  let {
    options = [],
    value = $bindable(""),
    orientation = "vertical",
    class: className,
    onValueChange,
    ...rest
  }: Props = $props()
</script>

<RadioGroup.Root
  bind:value
  {orientation}
  onValueChange={onValueChange}
  class={cn(
    "flex gap-2",
    orientation === "vertical" ? "flex-col" : "flex-row flex-wrap",
    className
  )}
  {...rest}
>
  {#each options as option}
    <div class="flex items-center gap-2">
      <RadioGroup.Item
        value={option.value}
        disabled={option.disabled}
        id="radio-{option.value}"
        class={cn(
          "aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
        )}
      >
        <RadioGroup.ItemIndicator class="flex items-center justify-center">
          <div class="h-2 w-2 rounded-full bg-background"></div>
        </RadioGroup.ItemIndicator>
      </RadioGroup.Item>
      <label
        for="radio-{option.value}"
        class={cn(
          "text-sm font-medium text-foreground leading-none",
          option.disabled && "cursor-not-allowed opacity-50"
        )}
      >
        {option.label}
      </label>
    </div>
  {/each}
</RadioGroup.Root>
