<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"

const props = withDefaults(
  defineProps<{
    orientation?: "horizontal" | "vertical"
    class?: string
  }>(),
  {
    orientation: "horizontal",
  }
)
</script>

<template>
  <div
    :class="
      cn(
        'button-group',
        props.orientation === 'vertical' ? 'button-group--vertical' : 'button-group--horizontal',
        props.class
      )
    "
    role="group"
  >
    <slot />
  </div>
</template>

<style scoped>
.button-group {
  display: inline-flex;
}

/* Horizontal */
.button-group--horizontal {
  flex-direction: row;
}

.button-group--horizontal :deep(> *) {
  border-radius: 0;
}

.button-group--horizontal :deep(> *:not(:first-child)) {
  margin-left: -1px;
}

.button-group--horizontal :deep(> *:first-child) {
  border-top-left-radius: var(--radius, 0.375rem);
  border-bottom-left-radius: var(--radius, 0.375rem);
}

.button-group--horizontal :deep(> *:last-child) {
  border-top-right-radius: var(--radius, 0.375rem);
  border-bottom-right-radius: var(--radius, 0.375rem);
}

.button-group--horizontal :deep(> *:focus) {
  position: relative;
  z-index: 1;
}

/* Vertical */
.button-group--vertical {
  flex-direction: column;
}

.button-group--vertical :deep(> *) {
  border-radius: 0;
  width: 100%;
}

.button-group--vertical :deep(> *:not(:first-child)) {
  margin-top: -1px;
}

.button-group--vertical :deep(> *:first-child) {
  border-top-left-radius: var(--radius, 0.375rem);
  border-top-right-radius: var(--radius, 0.375rem);
}

.button-group--vertical :deep(> *:last-child) {
  border-bottom-left-radius: var(--radius, 0.375rem);
  border-bottom-right-radius: var(--radius, 0.375rem);
}

.button-group--vertical :deep(> *:focus) {
  position: relative;
  z-index: 1;
}
</style>
