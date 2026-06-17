<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"

interface Props {
  title?: string
  description?: string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: undefined,
  description: undefined,
  class: undefined,
})
</script>

<template>
  <div :class="cn('empty-root flex flex-col items-center justify-center gap-3 py-12 px-6 text-center', props.class)">
    <!-- Icon slot -->
    <div
      v-if="$slots.icon"
      class="empty-icon flex h-12 w-12 items-center justify-center rounded-full bg-[var(--muted)] text-[var(--muted-foreground)]"
    >
      <slot name="icon" />
    </div>

    <!-- Default icon fallback -->
    <div
      v-else
      class="empty-icon-default flex h-12 w-12 items-center justify-center rounded-full bg-[var(--muted)] text-[var(--muted-foreground)]"
    >
      <svg
        class="h-6 w-6"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
    </div>

    <!-- Text content -->
    <div class="empty-text space-y-1">
      <h3 v-if="title" class="empty-title text-sm font-semibold text-[var(--foreground)]">
        {{ title }}
      </h3>
      <p v-if="description" class="empty-description text-sm text-[var(--muted-foreground)] max-w-xs">
        {{ description }}
      </p>
    </div>

    <!-- Action slot -->
    <div v-if="$slots.default" class="empty-action mt-2">
      <slot />
    </div>
  </div>
</template>
