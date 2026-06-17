<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"

interface Props {
  class?: string
}

const props = withDefaults(defineProps<Props>(), {})
</script>

<template>
  <div
    :class="
      cn(
        'flex items-stretch w-full rounded-md border border-[var(--border)] bg-[var(--background)] focus-within:ring-2 focus-within:ring-[var(--ring)] focus-within:ring-offset-1 overflow-hidden',
        props.class
      )
    "
  >
    <div
      v-if="$slots.prefix"
      class="flex items-center px-3 bg-[var(--muted)] border-r border-[var(--border)] text-[var(--muted-foreground)] text-sm shrink-0 select-none"
    >
      <slot name="prefix" />
    </div>

    <div class="flex-1 min-w-0">
      <slot />
    </div>

    <div
      v-if="$slots.suffix"
      class="flex items-center px-3 bg-[var(--muted)] border-l border-[var(--border)] text-[var(--muted-foreground)] text-sm shrink-0 select-none"
    >
      <slot name="suffix" />
    </div>
  </div>
</template>
