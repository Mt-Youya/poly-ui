<script setup lang="ts">
import { AccordionRoot, AccordionItem, AccordionTrigger, AccordionContent } from "reka-ui"
import { cn } from "@polyui/core/lib/utils"

const props = withDefaults(
  defineProps<{
    type?: "single" | "multiple"
    defaultValue?: string | string[]
    collapsible?: boolean
    class?: string
  }>(),
  {
    type: "single",
    collapsible: false,
  }
)

defineExpose({ AccordionItem, AccordionTrigger, AccordionContent })
</script>

<template>
  <AccordionRoot
    :type="props.type"
    :default-value="props.defaultValue"
    :collapsible="props.collapsible"
    :class="cn('w-full', props.class)"
  >
    <slot />
  </AccordionRoot>
</template>

<style scoped>
:deep([data-reka-accordion-item]) {
  border-bottom: 1px solid var(--border);
}

:deep([data-reka-accordion-trigger]) {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0;
  font-weight: 500;
  color: var(--foreground);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: color 0.2s;
  text-align: left;
}

:deep([data-reka-accordion-trigger]:hover) {
  color: var(--primary);
}

:deep([data-reka-accordion-trigger][data-state="open"] .accordion-chevron) {
  transform: rotate(180deg);
}

:deep([data-reka-accordion-content]) {
  overflow: hidden;
  font-size: 0.875rem;
  color: var(--foreground);
}

:deep([data-reka-accordion-content][data-state="open"]) {
  animation: accordion-down 0.2s ease-out;
}

:deep([data-reka-accordion-content][data-state="closed"]) {
  animation: accordion-up 0.2s ease-out;
}

:deep([data-reka-accordion-content-text]) {
  padding-bottom: 1rem;
}

@keyframes accordion-down {
  from {
    height: 0;
  }
  to {
    height: var(--reka-accordion-content-height);
  }
}

@keyframes accordion-up {
  from {
    height: var(--reka-accordion-content-height);
  }
  to {
    height: 0;
  }
}
</style>
