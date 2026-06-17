<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"

const props = withDefaults(
  defineProps<{
    ratio?: string
    class?: string
  }>(),
  {
    ratio: "16/9",
  }
)
</script>

<template>
  <div :class="cn('relative w-full overflow-hidden', props.class)" :style="{ aspectRatio: props.ratio }">
    <slot />
  </div>
</template>

<style scoped>
div :deep(*) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
