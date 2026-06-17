<script setup lang="ts">
import { computed } from "vue"
import { cn } from "@polyui/core/lib/utils"

interface Props {
  total: number
  page: number
  pageSize?: number
  siblingCount?: number
}

const props = withDefaults(defineProps<Props>(), {
  pageSize: 10,
  siblingCount: 1,
})

const emit = defineEmits<{
  "update:page": [page: number]
}>()

const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))

type PageItem = number | "ellipsis-start" | "ellipsis-end"

const pages = computed<PageItem[]>(() => {
  const total = totalPages.value
  const current = props.page
  const siblings = props.siblingCount

  // Always show first, last, current, and siblings around current
  const leftSibling = Math.max(2, current - siblings)
  const rightSibling = Math.min(total - 1, current + siblings)

  const showLeftEllipsis = leftSibling > 2
  const showRightEllipsis = rightSibling < total - 1

  const items: PageItem[] = [1]

  if (showLeftEllipsis) {
    items.push("ellipsis-start")
  } else {
    for (let i = 2; i < leftSibling; i++) items.push(i)
  }

  for (let i = leftSibling; i <= rightSibling; i++) {
    if (i !== 1 && i !== total) items.push(i)
  }

  if (showRightEllipsis) {
    items.push("ellipsis-end")
  } else {
    for (let i = rightSibling + 1; i < total; i++) items.push(i)
  }

  if (total > 1) items.push(total)

  return items
})

function goTo(page: number) {
  const clamped = Math.min(Math.max(1, page), totalPages.value)
  if (clamped !== props.page) {
    emit("update:page", clamped)
  }
}

const buttonBase = cn(
  "inline-flex items-center justify-center rounded-md text-sm font-medium h-9 min-w-[2.25rem] px-2",
  "border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]",
  "hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]",
  "focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-1",
  "disabled:pointer-events-none disabled:opacity-50",
  "transition-colors duration-150 select-none cursor-pointer"
)

const activeButton = cn(
  "bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]",
  "hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)]"
)
</script>

<template>
  <nav role="navigation" aria-label="Pagination" class="flex items-center gap-1 flex-wrap">
    <!-- Previous -->
    <button
      type="button"
      :disabled="props.page <= 1"
      :class="cn(buttonBase, 'gap-1 pl-2.5')"
      :aria-label="'Go to previous page'"
      @click="goTo(props.page - 1)"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m15 18-6-6 6-6" />
      </svg>
      <span class="sr-only">Previous</span>
    </button>

    <!-- Page numbers -->
    <template v-for="item in pages" :key="typeof item === 'number' ? item : item">
      <span
        v-if="item === 'ellipsis-start' || item === 'ellipsis-end'"
        class="inline-flex items-center justify-center h-9 w-9 text-sm text-[var(--muted-foreground)] select-none"
        aria-hidden="true"
      >
        &hellip;
      </span>
      <button
        v-else
        type="button"
        :class="cn(buttonBase, item === props.page && activeButton)"
        :aria-label="`Go to page ${item}`"
        :aria-current="item === props.page ? 'page' : undefined"
        @click="goTo(item)"
      >
        {{ item }}
      </button>
    </template>

    <!-- Next -->
    <button
      type="button"
      :disabled="props.page >= totalPages"
      :class="cn(buttonBase, 'gap-1 pr-2.5')"
      :aria-label="'Go to next page'"
      @click="goTo(props.page + 1)"
    >
      <span class="sr-only">Next</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </button>
  </nav>
</template>
