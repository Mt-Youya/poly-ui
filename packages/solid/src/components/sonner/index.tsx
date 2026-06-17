import { createSignal, For, Show } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export type ToastVariant = "default" | "success" | "error" | "warning" | "info"

export interface Toast {
  id: string
  title?: string
  description?: string
  variant?: ToastVariant
  duration?: number
  action?: { label: string; onClick: () => void }
}

const [toasts, setToasts] = createSignal<Toast[]>([])

function addToast(options: Omit<Toast, "id">): string {
  const id = Math.random().toString(36).slice(2, 9)
  const t: Toast = { id, duration: 4000, variant: "default", ...options }
  setToasts((prev) => [...prev, t])
  setTimeout(() => dismissToast(id), t.duration)
  return id
}

function dismissToast(id: string) {
  setToasts((prev) => prev.filter((t) => t.id !== id))
}

export const toast = Object.assign((options: Omit<Toast, "id">) => addToast(options), {
  success: (title: string, opts?: Partial<Omit<Toast, "id">>) => addToast({ ...opts, title, variant: "success" }),
  error: (title: string, opts?: Partial<Omit<Toast, "id">>) => addToast({ ...opts, title, variant: "error" }),
  warning: (title: string, opts?: Partial<Omit<Toast, "id">>) => addToast({ ...opts, title, variant: "warning" }),
  info: (title: string, opts?: Partial<Omit<Toast, "id">>) => addToast({ ...opts, title, variant: "info" }),
  dismiss: dismissToast,
})

const variantStyles: Record<ToastVariant, string> = {
  default: "border-border",
  success: "border-l-4 border-l-green-500 border-border",
  error: "border-l-4 border-l-destructive border-border",
  warning: "border-l-4 border-l-yellow-500 border-border",
  info: "border-l-4 border-l-blue-500 border-border",
}

export type ToasterPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"

const positionStyles: Record<ToasterPosition, string> = {
  "top-left": "top-4 left-4",
  "top-center": "top-4 left-1/2 -translate-x-1/2",
  "top-right": "top-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
  "bottom-right": "bottom-4 right-4",
}

export interface ToasterProps {
  position?: ToasterPosition
  class?: string
}

export function Toaster(props: ToasterProps) {
  const pos = () => props.position ?? "bottom-right"
  return (
    <div
      class={cn(
        "fixed z-[100] flex flex-col gap-2 w-full max-w-sm pointer-events-none",
        positionStyles[pos()],
        props.class
      )}
      aria-live="polite"
      aria-label="Notifications"
    >
      <For each={toasts()}>
        {(t) => (
          <div
            class={cn(
              "pointer-events-auto flex items-start gap-3 rounded-lg border bg-background p-4 shadow-lg",
              variantStyles[t.variant ?? "default"]
            )}
            role="alert"
          >
            <div class="flex-1 min-w-0">
              <Show when={t.title}>
                <p class="text-sm font-semibold leading-none">{t.title}</p>
              </Show>
              <Show when={t.description}>
                <p class="mt-1 text-xs text-muted-foreground">{t.description}</p>
              </Show>
              <Show when={t.action}>
                <button
                  onClick={() => {
                    t.action!.onClick()
                    dismissToast(t.id)
                  }}
                  class="mt-2 text-xs font-medium underline underline-offset-2 hover:no-underline"
                >
                  {t.action!.label}
                </button>
              </Show>
            </div>
            <button
              onClick={() => dismissToast(t.id)}
              class="shrink-0 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              aria-label="Dismiss notification"
            >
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
        )}
      </For>
    </div>
  )
}
