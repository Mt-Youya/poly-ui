<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectPortal,
  SelectContent,
  SelectViewport,
  SelectItem,
  SelectItemText,
  SelectItemIndicator,
  SelectScrollUpButton,
  SelectScrollDownButton,
} from "reka-ui"

interface SelectOption {
  label: string
  value: string
  disabled?: boolean
}

interface Props {
  options: SelectOption[]
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: "Select an option...",
  disabled: false,
})

const emit = defineEmits<{
  "update:modelValue": [value: string]
}>()
</script>

<template>
  <SelectRoot
    :model-value="props.modelValue"
    :disabled="props.disabled"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <SelectTrigger :class="cn('select-trigger', props.class)">
      <SelectValue :placeholder="props.placeholder" />
      <span class="select-icon">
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
    </SelectTrigger>

    <SelectPortal>
      <SelectContent class="select-content">
        <SelectScrollUpButton class="select-scroll-button">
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
            <path d="m18 15-6-6-6 6" />
          </svg>
        </SelectScrollUpButton>

        <SelectViewport class="select-viewport">
          <SelectItem
            v-for="option in props.options"
            :key="option.value"
            :value="option.value"
            :disabled="option.disabled"
            class="select-item"
          >
            <SelectItemIndicator class="select-item-indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </SelectItemIndicator>
            <SelectItemText>{{ option.label }}</SelectItemText>
          </SelectItem>
        </SelectViewport>

        <SelectScrollDownButton class="select-scroll-button">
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
        </SelectScrollDownButton>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>

<style scoped>
.select-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  width: 100%;
  min-width: 160px;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: var(--foreground);
  background-color: var(--background);
  border: 1px solid var(--border);
  border-radius: var(--radius, 0.375rem);
  cursor: pointer;
  outline: none;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
  white-space: nowrap;
}

.select-trigger:hover:not([data-disabled]) {
  border-color: var(--primary);
}

.select-trigger:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary) 20%, transparent);
}

.select-trigger[data-disabled] {
  opacity: 0.5;
  cursor: not-allowed;
}

.select-trigger[data-placeholder] {
  color: var(--muted-foreground, color-mix(in srgb, var(--foreground) 50%, transparent));
}

.select-icon {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  color: var(--muted-foreground, color-mix(in srgb, var(--foreground) 60%, transparent));
  transition: transform 0.2s ease;
}

.select-trigger[data-state="open"] .select-icon {
  transform: rotate(180deg);
}

.select-content {
  position: relative;
  z-index: 50;
  min-width: var(--reka-select-trigger-width);
  max-height: 320px;
  overflow: hidden;
  background-color: var(--popover, var(--background));
  border: 1px solid var(--border);
  border-radius: var(--radius, 0.375rem);
  box-shadow: 0 4px 16px color-mix(in srgb, var(--foreground) 12%, transparent);
  animation-duration: 0.15s;
  animation-timing-function: ease-out;
}

.select-content[data-state="open"][data-side="bottom"] {
  animation-name: slideDownAndFade;
}

.select-content[data-state="open"][data-side="top"] {
  animation-name: slideUpAndFade;
}

.select-viewport {
  padding: 0.25rem;
}

.select-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 0.5rem 0.375rem 1.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: var(--foreground);
  border-radius: calc(var(--radius, 0.375rem) - 2px);
  cursor: pointer;
  outline: none;
  position: relative;
  user-select: none;
  transition: background-color 0.1s ease;
}

.select-item:hover,
.select-item[data-highlighted] {
  background-color: var(--accent, color-mix(in srgb, var(--primary) 10%, transparent));
  color: var(--accent-foreground, var(--foreground));
}

.select-item[data-disabled] {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

.select-item[data-state="checked"] {
  color: var(--primary);
}

.select-item-indicator {
  position: absolute;
  left: 0.375rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1rem;
  height: 1rem;
}

.select-scroll-button {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem;
  cursor: default;
  color: var(--muted-foreground, color-mix(in srgb, var(--foreground) 60%, transparent));
}

@keyframes slideDownAndFade {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideUpAndFade {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
