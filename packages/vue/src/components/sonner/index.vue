<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"
import { ref, inject, provide, onUnmounted } from "vue"

export type ToastType = "default" | "success" | "error" | "warning" | "info"

export interface ToastOptions {
  type?: ToastType
  duration?: number
  description?: string
}

export interface ToastItem {
  id: number
  message: string
  type: ToastType
  description?: string
  duration: number
  visible: boolean
}

export interface ToastContext {
  toast: (message: string, options?: ToastOptions) => void
}

const TOAST_INJECT_KEY = Symbol("toast")

let toastIdCounter = 0

// Composable for consuming toasts from child components
export function useToast(): ToastContext {
  const ctx = inject<ToastContext>(TOAST_INJECT_KEY)
  if (!ctx) {
    throw new Error("useToast() must be used within a <Sonner> component tree")
  }
  return ctx
}

type Position = "top-right" | "top-left" | "bottom-right" | "bottom-left"

interface Props {
  position?: Position
  duration?: number
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  position: "bottom-right",
  duration: 3000,
})

const toasts = ref<ToastItem[]>([])
const timers = new Map<number, ReturnType<typeof setTimeout>>()

function addToast(message: string, options: ToastOptions = {}) {
  const id = ++toastIdCounter
  const duration = options.duration ?? props.duration

  const item: ToastItem = {
    id,
    message,
    type: options.type ?? "default",
    description: options.description,
    duration,
    visible: true,
  }

  toasts.value.push(item)

  const timer = setTimeout(() => {
    dismissToast(id)
  }, duration)

  timers.set(id, timer)
}

function dismissToast(id: number) {
  const item = toasts.value.find((t) => t.id === id)
  if (item) {
    item.visible = false
    // Remove from DOM after exit animation
    setTimeout(() => {
      toasts.value = toasts.value.filter((t) => t.id !== id)
    }, 300)
  }
  const timer = timers.get(id)
  if (timer) {
    clearTimeout(timer)
    timers.delete(id)
  }
}

onUnmounted(() => {
  timers.forEach((timer) => clearTimeout(timer))
  timers.clear()
})

// Provide toast context to descendants
provide<ToastContext>(TOAST_INJECT_KEY, {
  toast: addToast,
})

// Also expose for direct parent usage
defineExpose({ toast: addToast })

const positionClasses: Record<Position, string> = {
  "top-right": "toast-container--top-right",
  "top-left": "toast-container--top-left",
  "bottom-right": "toast-container--bottom-right",
  "bottom-left": "toast-container--bottom-left",
}

const typeIcons: Record<ToastType, string> = {
  default: "",
  success: "✓",
  error: "✕",
  warning: "⚠",
  info: "ℹ",
}
</script>

<template>
  <!-- Render children so they can use useToast() -->
  <slot />

  <!-- Toast container -->
  <Teleport to="body">
    <div
      :class="cn('toast-container', positionClasses[props.position], props.class)"
      role="region"
      aria-label="Notifications"
      aria-live="polite"
    >
      <TransitionGroup name="toast">
        <div
          v-for="item in toasts"
          :key="item.id"
          :class="cn('toast', `toast--${item.type}`, { 'toast--hidden': !item.visible })"
          role="alert"
        >
          <span v-if="item.type !== 'default'" class="toast-icon" aria-hidden="true">
            {{ typeIcons[item.type] }}
          </span>
          <div class="toast-body">
            <p class="toast-message">{{ item.message }}</p>
            <p v-if="item.description" class="toast-description">{{ item.description }}</p>
          </div>
          <button class="toast-dismiss" aria-label="Dismiss notification" @click="dismissToast(item.id)">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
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
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-container {
  position: fixed;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  pointer-events: none;
  max-width: 420px;
  width: 100%;
}

.toast-container--top-right {
  top: 0;
  right: 0;
}

.toast-container--top-left {
  top: 0;
  left: 0;
}

.toast-container--bottom-right {
  bottom: 0;
  right: 0;
  flex-direction: column-reverse;
}

.toast-container--bottom-left {
  bottom: 0;
  left: 0;
  flex-direction: column-reverse;
}

.toast {
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
  padding: 0.875rem 1rem;
  background-color: var(--background);
  border: 1px solid var(--border);
  border-radius: var(--radius, 0.5rem);
  box-shadow: 0 4px 16px color-mix(in srgb, var(--foreground) 12%, transparent);
  pointer-events: all;
  cursor: default;
  min-width: 280px;
}

.toast--success {
  border-color: color-mix(in srgb, #22c55e 40%, var(--border));
  background-color: color-mix(in srgb, #22c55e 6%, var(--background));
}

.toast--error {
  border-color: color-mix(in srgb, #ef4444 40%, var(--border));
  background-color: color-mix(in srgb, #ef4444 6%, var(--background));
}

.toast--warning {
  border-color: color-mix(in srgb, #f59e0b 40%, var(--border));
  background-color: color-mix(in srgb, #f59e0b 6%, var(--background));
}

.toast--info {
  border-color: color-mix(in srgb, var(--primary) 40%, var(--border));
  background-color: color-mix(in srgb, var(--primary) 6%, var(--background));
}

.toast-icon {
  font-size: 0.875rem;
  font-weight: 600;
  flex-shrink: 0;
  margin-top: 0.0625rem;
}

.toast--success .toast-icon {
  color: #22c55e;
}
.toast--error .toast-icon {
  color: #ef4444;
}
.toast--warning .toast-icon {
  color: #f59e0b;
}
.toast--info .toast-icon {
  color: var(--primary);
}

.toast-body {
  flex: 1;
  min-width: 0;
}

.toast-message {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--foreground);
  margin: 0;
  line-height: 1.4;
}

.toast-description {
  font-size: 0.8125rem;
  color: var(--muted-foreground, color-mix(in srgb, var(--foreground) 60%, transparent));
  margin: 0.25rem 0 0;
  line-height: 1.4;
}

.toast-dismiss {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0.25rem;
  border: none;
  background: transparent;
  color: var(--muted-foreground, color-mix(in srgb, var(--foreground) 50%, transparent));
  cursor: pointer;
  padding: 0;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
  margin-top: -0.125rem;
}

.toast-dismiss:hover {
  background-color: var(--accent, color-mix(in srgb, var(--foreground) 8%, transparent));
  color: var(--foreground);
}

/* TransitionGroup animations */
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(1rem) scale(0.97);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(1rem) scale(0.97);
}

.toast-move {
  transition: transform 0.25s ease;
}
</style>
