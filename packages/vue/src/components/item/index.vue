<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"

interface Props {
  label?: string
  description?: string
  disabled?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
})
</script>

<template>
  <div
    :class="
      cn(
        'flex items-center gap-3 px-3 py-2 text-sm text-[var(--foreground)]',
        props.disabled && 'opacity-50 pointer-events-none cursor-not-allowed',
        props.class
      )
    "
    :aria-disabled="props.disabled || undefined"
  >
    <span v-if="$slots.icon" class="shrink-0 text-[var(--muted-foreground)]">
      <slot name="icon" />
    </span>

    <div class="flex-1 min-w-0">
      <slot>
        <span v-if="props.label" class="block truncate font-medium leading-snug">
          {{ props.label }}
        </span>
        <span
          v-if="props.description"
          class="block truncate text-xs text-[var(--muted-foreground)] leading-snug mt-0.5"
        >
          {{ props.description }}
        </span>
      </slot>
    </div>

    <span v-if="$slots.badge" class="shrink-0 ml-auto">
      <slot name="badge" />
    </span>
  </div>
</template>
