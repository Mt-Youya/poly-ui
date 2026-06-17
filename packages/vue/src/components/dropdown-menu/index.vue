<script setup lang="ts">
import {
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "reka-ui"
import { cn } from "@polyui/core/lib/utils"

interface MenuItem {
  label: string
  value: string
  disabled?: boolean
  separator?: boolean
  icon?: string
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
  <DropdownMenuRoot>
    <DropdownMenuTrigger as-child>
      <slot />
    </DropdownMenuTrigger>

    <DropdownMenuPortal>
      <DropdownMenuContent
        :side-offset="4"
        :class="
          cn(
            'dropdown-menu-content z-50 min-w-[8rem] overflow-hidden rounded-md border p-1 shadow-md',
            'bg-[var(--background)] border-[var(--border)]',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
            'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
            'data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2'
          )
        "
      >
        <template v-for="item in items" :key="item.value">
          <DropdownMenuSeparator
            v-if="item.separator"
            :class="cn('dropdown-menu-separator -mx-1 my-1 h-px bg-[var(--border)]')"
          />
          <DropdownMenuItem
            v-else
            :disabled="item.disabled"
            :class="
              cn(
                'dropdown-menu-item relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors',
                'text-[var(--foreground)]',
                'focus:bg-[var(--accent)] focus:text-[var(--accent-foreground)]',
                'data-[disabled]:pointer-events-none data-[disabled]:opacity-50'
              )
            "
            @select="emit('select', item.value)"
          >
            <span v-if="item.icon" class="dropdown-menu-item-icon h-4 w-4 shrink-0" v-html="item.icon" />
            {{ item.label }}
          </DropdownMenuItem>
        </template>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>
