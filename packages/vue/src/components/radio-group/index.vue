<script setup lang="ts">
import { RadioGroupRoot, RadioGroupItem, RadioGroupIndicator } from "reka-ui"
import { cn } from "@polyui/core/lib/utils"

interface RadioOption {
  label: string
  value: string
  disabled?: boolean
}

interface Props {
  options: RadioOption[]
  modelValue?: string
  orientation?: "horizontal" | "vertical"
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  orientation: "vertical",
  disabled: false,
})

const emit = defineEmits<{
  "update:modelValue": [value: string]
}>()

function handleUpdate(value: string) {
  emit("update:modelValue", value)
}
</script>

<template>
  <RadioGroupRoot
    :model-value="props.modelValue"
    :orientation="props.orientation"
    :disabled="props.disabled"
    :class="cn('flex gap-2', props.orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap')"
    @update:model-value="handleUpdate"
  >
    <label
      v-for="option in props.options"
      :key="option.value"
      :class="
        cn(
          'flex items-center gap-2.5 cursor-pointer select-none group',
          (props.disabled || option.disabled) && 'cursor-not-allowed opacity-50'
        )
      "
    >
      <RadioGroupItem
        :value="option.value"
        :disabled="option.disabled"
        :class="
          cn(
            'aspect-square h-4 w-4 rounded-full border border-[var(--border)] bg-[var(--background)]',
            'text-[var(--primary)] shadow-sm outline-none',
            'focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-1',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'data-[state=checked]:border-[var(--primary)] data-[state=checked]:bg-[var(--primary)]',
            'transition-colors duration-150 shrink-0'
          )
        "
      >
        <RadioGroupIndicator class="flex items-center justify-center">
          <span class="block h-2 w-2 rounded-full bg-[var(--primary-foreground)]" />
        </RadioGroupIndicator>
      </RadioGroupItem>

      <span class="text-sm font-medium text-[var(--foreground)] leading-none">
        {{ option.label }}
      </span>
    </label>
  </RadioGroupRoot>
</template>
