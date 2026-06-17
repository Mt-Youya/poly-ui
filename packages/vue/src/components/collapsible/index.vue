<script setup lang="ts">
import { CollapsibleRoot, CollapsibleTrigger, CollapsibleContent } from "reka-ui"
import { cn } from "@polyui/core/lib/utils"

const props = withDefaults(
  defineProps<{
    open?: boolean
    defaultOpen?: boolean
    disabled?: boolean
    class?: string
  }>(),
  {
    defaultOpen: false,
    disabled: false,
  }
)

const emit = defineEmits<{
  "update:open": [value: boolean]
}>()

defineExpose({ CollapsibleTrigger, CollapsibleContent })
</script>

<template>
  <CollapsibleRoot
    :open="props.open"
    :default-open="props.defaultOpen"
    :disabled="props.disabled"
    :class="cn('collapsible', props.class)"
    @update:open="emit('update:open', $event)"
  >
    <!-- Trigger slot -->
    <CollapsibleTrigger as-child>
      <slot name="trigger" />
    </CollapsibleTrigger>

    <!-- Content slot -->
    <CollapsibleContent class="collapsible-content">
      <slot />
    </CollapsibleContent>
  </CollapsibleRoot>
</template>

<style scoped>
.collapsible {
  width: 100%;
}

.collapsible-content {
  overflow: hidden;
}

.collapsible-content[data-state="open"] {
  animation: collapsible-down 0.2s ease-out;
}

.collapsible-content[data-state="closed"] {
  animation: collapsible-up 0.2s ease-out;
}

@keyframes collapsible-down {
  from {
    height: 0;
  }
  to {
    height: var(--reka-collapsible-content-height);
  }
}

@keyframes collapsible-up {
  from {
    height: var(--reka-collapsible-content-height);
  }
  to {
    height: 0;
  }
}
</style>
