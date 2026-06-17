<script setup lang="ts">
import { HoverCardRoot, HoverCardTrigger, HoverCardPortal, HoverCardContent } from "reka-ui"
import { cn } from "@polyui/core/lib/utils"

interface Props {
  openDelay?: number
  closeDelay?: number
}

const props = withDefaults(defineProps<Props>(), {
  openDelay: 700,
  closeDelay: 300,
})
</script>

<template>
  <HoverCardRoot :open-delay="openDelay" :close-delay="closeDelay">
    <HoverCardTrigger as-child>
      <slot name="trigger" />
    </HoverCardTrigger>

    <HoverCardPortal>
      <HoverCardContent
        :side-offset="4"
        :class="
          cn(
            'hover-card-content z-50 w-64 rounded-md border p-4 shadow-md outline-none',
            'bg-[var(--background)] border-[var(--border)] text-[var(--foreground)]',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
            'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
            'data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2',
            'data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2'
          )
        "
      >
        <slot />
      </HoverCardContent>
    </HoverCardPortal>
  </HoverCardRoot>
</template>
