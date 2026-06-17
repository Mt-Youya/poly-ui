<script lang="ts" module>
  export type ToastType = "default" | "success" | "error" | "warning" | "info"

  export interface Toast {
    id: string
    message: string
    description?: string
    type?: ToastType
    duration?: number
  }

  let toasts = $state<Toast[]>([])

  export function createToast(
    message: string,
    options?: Omit<Toast, "id" | "message">
  ): string {
    const id = Math.random().toString(36).slice(2)
    const toast: Toast = {
      id,
      message,
      type: "default",
      duration: 4000,
      ...options,
    }
    toasts = [...toasts, toast]
    if (toast.duration && toast.duration > 0) {
      setTimeout(() => dismiss(id), toast.duration)
    }
    return id
  }

  export function dismiss(id: string) {
    toasts = toasts.filter((t) => t.id !== id)
  }
</script>

<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    position?: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"
    class?: string
  }

  let { position = "bottom-right", class: className }: Props = $props()

  const positionClass: Record<string, string> = {
    "top-left": "top-4 left-4",
    "top-center": "top-4 left-1/2 -translate-x-1/2",
    "top-right": "top-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
    "bottom-right": "bottom-4 right-4",
  }

  const typeClass: Record<ToastType, string> = {
    default: "border-border bg-background text-foreground",
    success: "border-green-200 bg-green-50 text-green-900 dark:border-green-800 dark:bg-green-950 dark:text-green-100",
    error: "border-red-200 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100",
    warning: "border-yellow-200 bg-yellow-50 text-yellow-900 dark:border-yellow-800 dark:bg-yellow-950 dark:text-yellow-100",
    info: "border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-100",
  }

  const typeIcon: Record<ToastType, string> = {
    default: "",
    success: "✓",
    error: "✕",
    warning: "⚠",
    info: "ℹ",
  }
</script>

<div
  aria-live="polite"
  aria-label="Notifications"
  class={cn(
    "fixed z-[100] flex flex-col gap-2 pointer-events-none",
    positionClass[position],
    className
  )}
>
  {#each toasts as toast (toast.id)}
    <div
      role="alert"
      class={cn(
        "pointer-events-auto flex w-80 items-start gap-3 rounded-xl border p-4 shadow-lg",
        "animate-in slide-in-from-bottom-2 fade-in-0 duration-200",
        typeClass[toast.type ?? "default"]
      )}
    >
      {#if toast.type && typeIcon[toast.type]}
        <span class="mt-0.5 shrink-0 text-sm font-bold">{typeIcon[toast.type]}</span>
      {/if}
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium leading-snug">{toast.message}</p>
        {#if toast.description}
          <p class="mt-1 text-xs opacity-80">{toast.description}</p>
        {/if}
      </div>
      <button
        type="button"
        onclick={() => dismiss(toast.id)}
        aria-label="Dismiss"
        class="shrink-0 rounded-sm opacity-60 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
        </svg>
      </button>
    </div>
  {/each}
</div>
