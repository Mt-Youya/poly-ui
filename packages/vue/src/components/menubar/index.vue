<script setup lang="ts">
import {
  MenubarRoot,
  MenubarMenu,
  MenubarTrigger,
  MenubarPortal,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarShortcut,
} from "reka-ui"
import { cn } from "@polyui/core/lib/utils"

interface MenubarItemDef {
  label: string
  value: string
  shortcut?: string
  disabled?: boolean
  separator?: boolean
}

interface MenubarMenuDef {
  label: string
  items: MenubarItemDef[]
}

interface Props {
  menus: MenubarMenuDef[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  select: [value: string]
}>()

function handleSelect(value: string) {
  emit("select", value)
}
</script>

<template>
  <MenubarRoot
    :class="cn('flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--background)] p-1')"
  >
    <MenubarMenu v-for="menu in props.menus" :key="menu.label">
      <MenubarTrigger
        :class="
          cn(
            'flex items-center rounded px-3 py-1.5 text-sm font-medium text-[var(--foreground)] outline-none select-none cursor-default',
            'hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]',
            'data-[state=open]:bg-[var(--accent)] data-[state=open]:text-[var(--accent-foreground)]',
            'focus:bg-[var(--accent)] focus:text-[var(--accent-foreground)]',
            'transition-colors duration-150'
          )
        "
      >
        {{ menu.label }}
      </MenubarTrigger>

      <MenubarPortal>
        <MenubarContent
          :class="
            cn(
              'z-50 min-w-[12rem] overflow-hidden rounded-md border border-[var(--border)] bg-[var(--popover)] p-1 shadow-md text-[var(--popover-foreground)]',
              'data-[state=open]:animate-in data-[state=closed]:animate-out',
              'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
              'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
              'data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2'
            )
          "
          align="start"
          :side-offset="6"
          :align-offset="-4"
        >
          <template v-for="item in menu.items" :key="item.value">
            <MenubarSeparator v-if="item.separator" class="my-1 h-px bg-[var(--border)]" />
            <MenubarItem
              v-else
              :disabled="item.disabled"
              :class="
                cn(
                  'relative flex cursor-default select-none items-center rounded px-2 py-1.5 text-sm outline-none',
                  'focus:bg-[var(--accent)] focus:text-[var(--accent-foreground)]',
                  'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
                  'transition-colors duration-100'
                )
              "
              @select="handleSelect(item.value)"
            >
              <span class="flex-1">{{ item.label }}</span>
              <MenubarShortcut
                v-if="item.shortcut"
                class="ml-auto pl-4 text-xs tracking-widest text-[var(--muted-foreground)]"
              >
                {{ item.shortcut }}
              </MenubarShortcut>
            </MenubarItem>
          </template>
        </MenubarContent>
      </MenubarPortal>
    </MenubarMenu>
  </MenubarRoot>
</template>
