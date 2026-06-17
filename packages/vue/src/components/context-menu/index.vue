<script setup lang="ts">
import {
  ContextMenuRoot,
  ContextMenuTrigger,
  ContextMenuPortal,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
} from "reka-ui"
import { cn } from "@polyui/core/lib/utils"

interface MenuItem {
  label: string
  value: string
  disabled?: boolean
  separator?: boolean
}

interface Props {
  items: MenuItem[]
}

defineProps<Props>()

const emit = defineEmits<{
  select: [value: string]
}>()
</script>

<template>
  <ContextMenuRoot>
    <ContextMenuTrigger as-child>
      <slot />
    </ContextMenuTrigger>

    <ContextMenuPortal>
      <ContextMenuContent
        :class="
          cn(
            'context-menu-content z-50 min-w-[10rem] overflow-hidden rounded-md border p-1 shadow-md',
            'bg-[var(--background)] border-[var(--border)]',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
            'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95'
          )
        "
      >
        <template v-for="item in items" :key="item.value">
          <ContextMenuSeparator
            v-if="item.separator"
            :class="cn('context-menu-separator -mx-1 my-1 h-px bg-[var(--border)]')"
          />
          <ContextMenuItem
            v-else
            :disabled="item.disabled"
            :class="
              cn(
                'context-menu-item relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors',
                'text-[var(--foreground)]',
                'focus:bg-[var(--accent)] focus:text-[var(--accent-foreground)]',
                'data-[disabled]:pointer-events-none data-[disabled]:opacity-50'
              )
            "
            @select="emit('select', item.value)"
          >
            {{ item.label }}
          </ContextMenuItem>
        </template>
      </ContextMenuContent>
    </ContextMenuPortal>
  </ContextMenuRoot>
</template>
