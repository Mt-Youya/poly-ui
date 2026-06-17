<script setup lang="ts">
import {
  NavigationMenuRoot,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
} from "reka-ui"
import { cn } from "@polyui/core/lib/utils"

interface NavChild {
  label: string
  href: string
  description?: string
}

interface NavItem {
  label: string
  href?: string
  children?: NavChild[]
}

interface Props {
  items: NavItem[]
}

const props = defineProps<Props>()
</script>

<template>
  <NavigationMenuRoot class="relative z-10 flex items-center">
    <NavigationMenuList class="flex items-center gap-1 list-none m-0 p-0">
      <NavigationMenuItem v-for="item in props.items" :key="item.label" class="relative">
        <!-- Item with children: renders trigger + dropdown -->
        <template v-if="item.children && item.children.length">
          <NavigationMenuTrigger
            :class="
              cn(
                'group inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium',
                'text-[var(--foreground)] outline-none select-none cursor-default',
                'hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]',
                'focus:bg-[var(--accent)] focus:text-[var(--accent-foreground)]',
                'data-[state=open]:bg-[var(--accent)] data-[state=open]:text-[var(--accent-foreground)]',
                'transition-colors duration-150'
              )
            "
          >
            {{ item.label }}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="transition-transform duration-200 group-data-[state=open]:rotate-180"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </NavigationMenuTrigger>

          <NavigationMenuContent
            :class="
              cn(
                'absolute top-full left-0 mt-1.5 w-[22rem]',
                'rounded-lg border border-[var(--border)] bg-[var(--popover)] shadow-lg p-2',
                'data-[motion=from-start]:animate-in data-[motion=from-start]:fade-in data-[motion=from-start]:slide-in-from-left-4',
                'data-[motion=from-end]:animate-in data-[motion=from-end]:fade-in data-[motion=from-end]:slide-in-from-right-4',
                'data-[motion=to-start]:animate-out data-[motion=to-start]:fade-out data-[motion=to-start]:slide-out-to-left-4',
                'data-[motion=to-end]:animate-out data-[motion=to-end]:fade-out data-[motion=to-end]:slide-out-to-right-4'
              )
            "
          >
            <ul class="grid gap-1 list-none m-0 p-0">
              <li v-for="child in item.children" :key="child.href">
                <NavigationMenuLink as-child>
                  <a
                    :href="child.href"
                    :class="
                      cn(
                        'flex flex-col rounded-md px-3 py-2.5 no-underline outline-none',
                        'hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]',
                        'focus:bg-[var(--accent)] focus:text-[var(--accent-foreground)]',
                        'transition-colors duration-150 group'
                      )
                    "
                  >
                    <span class="text-sm font-medium text-[var(--foreground)] leading-snug">
                      {{ child.label }}
                    </span>
                    <span
                      v-if="child.description"
                      class="mt-0.5 text-xs text-[var(--muted-foreground)] leading-snug line-clamp-2"
                    >
                      {{ child.description }}
                    </span>
                  </a>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </template>

        <!-- Leaf item: plain link -->
        <NavigationMenuLink v-else as-child>
          <a
            :href="item.href"
            :class="
              cn(
                'inline-flex items-center rounded-md px-3 py-2 text-sm font-medium no-underline outline-none',
                'text-[var(--foreground)]',
                'hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]',
                'focus:bg-[var(--accent)] focus:text-[var(--accent-foreground)]',
                'transition-colors duration-150'
              )
            "
          >
            {{ item.label }}
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>

    <NavigationMenuIndicator
      class="top-full z-10 flex h-1.5 items-end justify-center overflow-hidden data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in"
    >
      <div class="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-[var(--border)] shadow-md" />
    </NavigationMenuIndicator>

    <div class="absolute top-full left-0 flex w-full justify-center perspective-[2000px]">
      <NavigationMenuViewport
        class="relative mt-1.5 h-[var(--reka-navigation-menu-viewport-height)] w-full origin-top-center overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--popover)] shadow-lg transition-[width,height] duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90"
      />
    </div>
  </NavigationMenuRoot>
</template>
