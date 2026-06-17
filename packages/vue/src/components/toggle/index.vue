<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"

type Size = "sm" | "md" | "lg"

interface Props {
  modelValue?: boolean
  disabled?: boolean
  size?: Size
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  disabled: false,
  size: "md",
})

const emit = defineEmits<{
  "update:modelValue": [value: boolean]
}>()

function handleClick() {
  if (!props.disabled) {
    emit("update:modelValue", !props.modelValue)
  }
}
</script>

<template>
  <button
    type="button"
    :class="
      cn(
        'toggle',
        `toggle--${props.size}`,
        {
          'toggle--pressed': props.modelValue,
          'toggle--disabled': props.disabled,
        },
        props.class
      )
    "
    :disabled="props.disabled"
    :aria-pressed="props.modelValue"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<style scoped>
.toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
  color: var(--foreground);
  background-color: transparent;
  border: 1px solid var(--border);
  border-radius: var(--radius, 0.375rem);
  cursor: pointer;
  outline: none;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;
  user-select: none;
  white-space: nowrap;
}

/* Sizes */
.toggle--sm {
  padding: 0.25rem 0.625rem;
  font-size: 0.8125rem;
  min-height: 2rem;
}

.toggle--md {
  padding: 0.4375rem 0.875rem;
  min-height: 2.25rem;
}

.toggle--lg {
  padding: 0.625rem 1.125rem;
  font-size: 1rem;
  min-height: 2.75rem;
}

/* Hover */
.toggle:hover:not(.toggle--disabled) {
  background-color: var(--accent, color-mix(in srgb, var(--foreground) 6%, transparent));
  border-color: color-mix(in srgb, var(--foreground) 30%, transparent);
}

/* Focus */
.toggle:focus-visible {
  box-shadow:
    0 0 0 2px var(--background),
    0 0 0 4px var(--primary);
}

/* Pressed / active state */
.toggle--pressed {
  background-color: var(--primary);
  color: var(--primary-foreground, #fff);
  border-color: var(--primary);
}

.toggle--pressed:hover:not(.toggle--disabled) {
  background-color: color-mix(in srgb, var(--primary) 88%, var(--foreground));
  border-color: color-mix(in srgb, var(--primary) 88%, var(--foreground));
}

/* Disabled */
.toggle--disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}
</style>
