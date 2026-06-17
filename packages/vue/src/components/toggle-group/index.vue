<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"
import { computed } from "vue"

interface ToggleOption {
  label: string
  value: string
  disabled?: boolean
}

interface Props {
  type?: "single" | "multiple"
  modelValue?: string | string[]
  options: ToggleOption[]
  disabled?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: "single",
  disabled: false,
})

const emit = defineEmits<{
  "update:modelValue": [value: string | string[]]
}>()

function isSelected(value: string): boolean {
  if (props.type === "multiple") {
    return Array.isArray(props.modelValue) ? props.modelValue.includes(value) : false
  }
  return props.modelValue === value
}

function handleToggle(value: string) {
  if (props.disabled) return

  if (props.type === "multiple") {
    const current = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const idx = current.indexOf(value)
    if (idx === -1) {
      emit("update:modelValue", [...current, value])
    } else {
      current.splice(idx, 1)
      emit("update:modelValue", current)
    }
  } else {
    // Single: deselect if already selected, otherwise select
    emit("update:modelValue", props.modelValue === value ? "" : value)
  }
}
</script>

<template>
  <div :class="cn('toggle-group', { 'toggle-group--disabled': props.disabled }, props.class)" role="group">
    <button
      v-for="option in props.options"
      :key="option.value"
      type="button"
      :class="
        cn('toggle-group-item', {
          'toggle-group-item--active': isSelected(option.value),
          'toggle-group-item--disabled': props.disabled || option.disabled,
        })
      "
      :disabled="props.disabled || option.disabled"
      :aria-pressed="isSelected(option.value)"
      @click="handleToggle(option.value)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<style scoped>
.toggle-group {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--border);
  border-radius: var(--radius, 0.375rem);
  overflow: hidden;
  gap: 0;
}

.toggle-group--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.toggle-group-item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 0.875rem;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
  color: var(--foreground);
  background-color: var(--background);
  border: none;
  border-right: 1px solid var(--border);
  cursor: pointer;
  outline: none;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
  white-space: nowrap;
  user-select: none;
}

.toggle-group-item:last-child {
  border-right: none;
}

.toggle-group-item:hover:not(.toggle-group-item--disabled) {
  background-color: var(--accent, color-mix(in srgb, var(--foreground) 6%, transparent));
}

.toggle-group-item:focus-visible {
  position: relative;
  z-index: 1;
  box-shadow: inset 0 0 0 2px var(--primary);
}

.toggle-group-item--active {
  background-color: var(--primary);
  color: var(--primary-foreground, #fff);
}

.toggle-group-item--active:hover {
  background-color: color-mix(in srgb, var(--primary) 90%, var(--foreground));
}

.toggle-group-item--disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}
</style>
