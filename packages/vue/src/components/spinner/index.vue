<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"
import { computed } from "vue"

type Size = "sm" | "md" | "lg"

interface Props {
  size?: Size
  color?: string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: "md",
})

const dimensions: Record<Size, number> = {
  sm: 16,
  md: 24,
  lg: 36,
}

const strokeWidths: Record<Size, number> = {
  sm: 2.5,
  md: 2.5,
  lg: 2,
}

const svgSize = computed(() => dimensions[props.size])
const strokeWidth = computed(() => strokeWidths[props.size])
const radius = computed(() => (svgSize.value - strokeWidth.value * 2) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const dasharray = computed(() => `${circumference.value * 0.75} ${circumference.value * 0.25}`)
const center = computed(() => svgSize.value / 2)
</script>

<template>
  <svg
    :class="cn('spinner', `spinner--${props.size}`, props.class)"
    :width="svgSize"
    :height="svgSize"
    :viewBox="`0 0 ${svgSize} ${svgSize}`"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="status"
    aria-label="Loading"
  >
    <!-- Track circle -->
    <circle
      :cx="center"
      :cy="center"
      :r="radius"
      :stroke-width="strokeWidth"
      stroke="currentColor"
      class="spinner-track"
    />
    <!-- Spinning arc -->
    <circle
      :cx="center"
      :cy="center"
      :r="radius"
      :stroke-width="strokeWidth"
      :stroke="props.color || 'currentColor'"
      :stroke-dasharray="dasharray"
      stroke-linecap="round"
      class="spinner-arc"
    />
  </svg>
</template>

<style scoped>
.spinner {
  display: inline-block;
  flex-shrink: 0;
  color: var(--primary);
  animation: spin 0.75s linear infinite;
}

.spinner--sm {
  width: 16px;
  height: 16px;
}

.spinner--md {
  width: 24px;
  height: 24px;
}

.spinner--lg {
  width: 36px;
  height: 36px;
}

.spinner-track {
  opacity: 0.2;
}

.spinner-arc {
  transform-origin: center;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
