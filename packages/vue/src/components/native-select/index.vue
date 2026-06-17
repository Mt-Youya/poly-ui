<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"

interface SelectOption {
  label: string
  value: string
}

interface Props {
  options: SelectOption[]
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
})

const emit = defineEmits<{
  "update:modelValue": [value: string]
}>()

function handleChange(event: Event) {
  const target = event.target as HTMLSelectElement
  emit("update:modelValue", target.value)
}
</script>

<template>
  <div class="relative inline-flex w-full">
    <select
      :value="props.modelValue"
      :disabled="props.disabled"
      :class="
        cn(
          'w-full appearance-none rounded-md border border-[var(--border)] bg-[var(--background)]',
          'px-3 py-2 pr-9 text-sm text-[var(--foreground)]',
          'focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-1',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'transition-colors duration-150',
          props.class
        )
      "
      @change="handleChange"
    >
      <option v-if="props.placeholder" value="" disabled :selected="!props.modelValue">
        {{ props.placeholder }}
      </option>
      <option v-for="option in props.options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>

    <span
      class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-[var(--muted-foreground)]"
      aria-hidden="true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  </div>
</template>
