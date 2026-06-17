<script setup lang="ts">
import { computed } from "vue"
import { cn } from "@polyui/core/lib/utils"

interface Props {
  keys: string | string[]
  separator?: string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  separator: "+",
})

const keyList = computed<string[]>(() => (Array.isArray(props.keys) ? props.keys : [props.keys]))
</script>

<template>
  <span :class="cn('inline-flex items-center gap-0.5', props.class)">
    <template v-for="(key, index) in keyList" :key="index">
      <span v-if="index > 0" class="text-[var(--muted-foreground)] text-xs select-none mx-0.5" aria-hidden="true">
        {{ props.separator }}
      </span>
      <kbd
        class="inline-flex items-center justify-center rounded border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[0.7rem] font-medium text-[var(--foreground)] shadow-[0_1px_0_0_var(--border)] min-w-[1.5rem] leading-none"
      >
        {{ key }}
      </kbd>
    </template>
  </span>
</template>
