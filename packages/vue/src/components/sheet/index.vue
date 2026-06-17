<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"
import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "reka-ui"

type Side = "left" | "right" | "top" | "bottom"

interface Props {
  open?: boolean
  side?: Side
  title?: string
  description?: string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  open: false,
  side: "right",
})

const emit = defineEmits<{
  "update:open": [value: boolean]
}>()
</script>

<template>
  <DialogRoot :open="props.open" @update:open="emit('update:open', $event)">
    <DialogTrigger as-child>
      <slot name="trigger" />
    </DialogTrigger>

    <DialogPortal>
      <DialogOverlay class="sheet-overlay" />

      <DialogContent :class="cn('sheet-content', `sheet-content--${props.side}`, props.class)">
        <div class="sheet-header" v-if="props.title || props.description">
          <DialogTitle v-if="props.title" class="sheet-title">
            {{ props.title }}
          </DialogTitle>
          <DialogDescription v-if="props.description" class="sheet-description">
            {{ props.description }}
          </DialogDescription>
        </div>

        <slot />

        <DialogClose class="sheet-close" aria-label="Close">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </DialogClose>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

<style scoped>
.sheet-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background-color: color-mix(in srgb, var(--foreground) 40%, transparent);
  backdrop-filter: blur(2px);
  animation: overlayShow 0.2s ease;
}

.sheet-content {
  position: fixed;
  z-index: 50;
  background-color: var(--background);
  box-shadow: 0 8px 32px color-mix(in srgb, var(--foreground) 20%, transparent);
  outline: none;
  overflow-y: auto;
  transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}

/* Right side */
.sheet-content--right {
  top: 0;
  right: 0;
  bottom: 0;
  width: min(480px, 90vw);
  border-left: 1px solid var(--border);
  padding: 1.5rem;
}

.sheet-content--right[data-state="open"] {
  animation: slideInFromRight 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}

.sheet-content--right[data-state="closed"] {
  animation: slideOutToRight 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}

/* Left side */
.sheet-content--left {
  top: 0;
  left: 0;
  bottom: 0;
  width: min(480px, 90vw);
  border-right: 1px solid var(--border);
  padding: 1.5rem;
}

.sheet-content--left[data-state="open"] {
  animation: slideInFromLeft 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}

.sheet-content--left[data-state="closed"] {
  animation: slideOutToLeft 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}

/* Top side */
.sheet-content--top {
  top: 0;
  left: 0;
  right: 0;
  height: min(360px, 90vh);
  border-bottom: 1px solid var(--border);
  padding: 1.5rem;
}

.sheet-content--top[data-state="open"] {
  animation: slideInFromTop 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}

.sheet-content--top[data-state="closed"] {
  animation: slideOutToTop 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}

/* Bottom side */
.sheet-content--bottom {
  bottom: 0;
  left: 0;
  right: 0;
  height: min(360px, 90vh);
  border-top: 1px solid var(--border);
  padding: 1.5rem;
}

.sheet-content--bottom[data-state="open"] {
  animation: slideInFromBottom 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}

.sheet-content--bottom[data-state="closed"] {
  animation: slideOutToBottom 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}

.sheet-header {
  margin-bottom: 1.25rem;
  padding-right: 2rem;
}

.sheet-title {
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.5;
  color: var(--foreground);
  margin: 0 0 0.375rem;
}

.sheet-description {
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--muted-foreground, color-mix(in srgb, var(--foreground) 60%, transparent));
  margin: 0;
}

.sheet-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius, 0.375rem);
  border: none;
  background: transparent;
  color: var(--muted-foreground, color-mix(in srgb, var(--foreground) 60%, transparent));
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
  outline: none;
}

.sheet-close:hover {
  background-color: var(--accent, color-mix(in srgb, var(--foreground) 8%, transparent));
  color: var(--foreground);
}

.sheet-close:focus-visible {
  box-shadow: 0 0 0 2px var(--primary);
}

@keyframes overlayShow {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideInFromRight {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

@keyframes slideOutToRight {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(100%);
  }
}

@keyframes slideInFromLeft {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

@keyframes slideOutToLeft {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-100%);
  }
}

@keyframes slideInFromTop {
  from {
    transform: translateY(-100%);
  }
  to {
    transform: translateY(0);
  }
}

@keyframes slideOutToTop {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-100%);
  }
}

@keyframes slideInFromBottom {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

@keyframes slideOutToBottom {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(100%);
  }
}
</style>
