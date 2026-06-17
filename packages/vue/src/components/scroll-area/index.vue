<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"

interface Props {
  class?: string
  maxHeight?: string
}

const props = withDefaults(defineProps<Props>(), {
  maxHeight: "300px",
})
</script>

<template>
  <div :class="cn('scroll-area', props.class)" :style="{ maxHeight: props.maxHeight }">
    <slot />
  </div>
</template>

<style scoped>
.scroll-area {
  overflow: auto;
  width: 100%;
  position: relative;
}

.scroll-area::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.scroll-area::-webkit-scrollbar-track {
  background: transparent;
  border-radius: 9999px;
}

.scroll-area::-webkit-scrollbar-thumb {
  background-color: var(--border);
  border-radius: 9999px;
  border: 2px solid transparent;
  background-clip: content-box;
}

.scroll-area::-webkit-scrollbar-thumb:hover {
  background-color: var(--foreground);
  background-clip: content-box;
}

.scroll-area::-webkit-scrollbar-corner {
  background: transparent;
}

/* Firefox */
.scroll-area {
  scrollbar-width: thin;
  scrollbar-color: var(--border) transparent;
}
</style>
