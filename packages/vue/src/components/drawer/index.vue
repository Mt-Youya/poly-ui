<script setup lang="ts">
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
import { cn } from "@polyui/core/lib/utils"

interface Props {
  open?: boolean
  title?: string
  description?: string
}

const props = withDefaults(defineProps<Props>(), {
  open: false,
  title: undefined,
  description: undefined,
})

const emit = defineEmits<{
  "update:open": [value: boolean]
}>()

function onOpenChange(val: boolean) {
  emit("update:open", val)
}
</script>

<template>
  <DialogRoot :open="open" @update:open="onOpenChange">
    <DialogTrigger as-child>
      <slot name="trigger" />
    </DialogTrigger>

    <DialogPortal>
      <DialogOverlay
        :class="
          cn(
            'drawer-overlay fixed inset-0 z-50',
            'bg-black/60 backdrop-blur-sm',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0'
          )
        "
      />

      <DialogContent
        :class="
          cn(
            'drawer-content fixed bottom-0 left-0 right-0 z-50',
            'flex flex-col rounded-t-2xl border-t border-x p-6',
            'bg-[var(--background)] border-[var(--border)]',
            'max-h-[85vh] overflow-y-auto',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            'data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
            'duration-300 ease-in-out'
          )
        "
      >
        <!-- Drag handle -->
        <div class="drawer-handle mx-auto mb-4 h-1.5 w-12 shrink-0 rounded-full bg-[var(--muted)]" />

        <!-- Header -->
        <div v-if="title || description" class="drawer-header mb-4 space-y-1.5">
          <DialogTitle
            v-if="title"
            :class="cn('drawer-title text-lg font-semibold leading-none tracking-tight text-[var(--foreground)]')"
          >
            {{ title }}
          </DialogTitle>
          <DialogDescription
            v-if="description"
            :class="cn('drawer-description text-sm text-[var(--muted-foreground)]')"
          >
            {{ description }}
          </DialogDescription>
        </div>

        <!-- Default slot -->
        <div class="drawer-body flex-1">
          <slot />
        </div>

        <!-- Close button -->
        <DialogClose
          :class="
            cn(
              'drawer-close absolute right-4 top-4 rounded-sm opacity-70 transition-opacity',
              'text-[var(--foreground)] hover:opacity-100',
              'focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2'
            )
          "
          aria-label="Close drawer"
        >
          <svg
            class="h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </DialogClose>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
