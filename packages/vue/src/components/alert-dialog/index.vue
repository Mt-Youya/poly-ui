<script setup lang="ts">
import {
  AlertDialogRoot,
  AlertDialogTrigger,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "reka-ui"
import { cn } from "@polyui/core/lib/utils"

const props = withDefaults(
  defineProps<{
    open?: boolean
    defaultOpen?: boolean
    class?: string
  }>(),
  {
    defaultOpen: false,
  }
)

const emit = defineEmits<{
  "update:open": [value: boolean]
}>()

defineExpose({
  AlertDialogTrigger,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
})
</script>

<template>
  <AlertDialogRoot :open="props.open" :default-open="props.defaultOpen" @update:open="emit('update:open', $event)">
    <slot />
  </AlertDialogRoot>
</template>

<style scoped>
:deep([data-reka-alert-dialog-overlay]) {
  position: fixed;
  inset: 0;
  z-index: 50;
  background-color: rgba(0, 0, 0, 0.5);
  animation: fade-in 0.15s ease;
}

:deep([data-reka-alert-dialog-content]) {
  position: fixed;
  left: 50%;
  top: 50%;
  z-index: 50;
  transform: translate(-50%, -50%);
  width: 100%;
  max-width: 32rem;
  background-color: var(--background);
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  padding: 1.5rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  animation: zoom-in 0.15s ease;
}

:deep([data-reka-alert-dialog-title]) {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--foreground);
  margin-bottom: 0.5rem;
}

:deep([data-reka-alert-dialog-description]) {
  font-size: 0.875rem;
  color: var(--muted-foreground, var(--foreground));
  margin-bottom: 1.5rem;
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes zoom-in {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}
</style>
