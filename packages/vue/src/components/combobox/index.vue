<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import { cn } from "@polyui/core/lib/utils"

interface Option {
  label: string
  value: string
}

interface Props {
  options: Option[]
  modelValue?: string
  placeholder?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  placeholder: "Search...",
  disabled: false,
})

const emit = defineEmits<{
  "update:modelValue": [value: string]
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const containerRef = ref<HTMLDivElement | null>(null)
const query = ref("")
const open = ref(false)
const activeIndex = ref(-1)

const selectedLabel = computed(() => {
  if (!props.modelValue) return ""
  return props.options.find((o) => o.value === props.modelValue)?.label ?? ""
})

const filtered = computed(() => {
  const q = query.value.toLowerCase().trim()
  if (!q) return props.options
  return props.options.filter((o) => o.label.toLowerCase().includes(q))
})

function openDropdown() {
  if (props.disabled) return
  query.value = ""
  open.value = true
  activeIndex.value = -1
}

function closeDropdown() {
  open.value = false
  query.value = ""
  activeIndex.value = -1
}

function selectOption(option: Option) {
  emit("update:modelValue", option.value)
  closeDropdown()
}

function onKeydown(e: KeyboardEvent) {
  if (!open.value) {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
      e.preventDefault()
      openDropdown()
    }
    return
  }
  if (e.key === "ArrowDown") {
    e.preventDefault()
    activeIndex.value = Math.min(activeIndex.value + 1, filtered.value.length - 1)
  } else if (e.key === "ArrowUp") {
    e.preventDefault()
    activeIndex.value = Math.max(activeIndex.value - 1, 0)
  } else if (e.key === "Enter") {
    e.preventDefault()
    if (activeIndex.value >= 0 && filtered.value[activeIndex.value]) {
      selectOption(filtered.value[activeIndex.value])
    }
  } else if (e.key === "Escape") {
    e.preventDefault()
    closeDropdown()
  }
}

function onClickOutside(e: MouseEvent) {
  if (containerRef.value && !containerRef.value.contains(e.target as Node)) {
    closeDropdown()
  }
}

onMounted(() => document.addEventListener("mousedown", onClickOutside))
onBeforeUnmount(() => document.removeEventListener("mousedown", onClickOutside))
</script>

<template>
  <div ref="containerRef" :class="cn('combobox-root relative w-full', disabled && 'opacity-50 pointer-events-none')">
    <!-- Trigger button -->
    <button
      type="button"
      :disabled="disabled"
      :aria-expanded="open"
      aria-haspopup="listbox"
      :class="
        cn(
          'combobox-trigger flex h-9 w-full items-center justify-between rounded-md border px-3 py-2 text-sm',
          'bg-transparent focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors',
          'border-[var(--border)] text-[var(--foreground)] focus:ring-[var(--primary)]'
        )
      "
      @click="openDropdown"
      @keydown="onKeydown"
    >
      <span :class="cn(!selectedLabel && 'text-[var(--muted-foreground)]')">
        {{ selectedLabel || placeholder }}
      </span>
      <svg
        :class="cn('h-4 w-4 shrink-0 opacity-50 transition-transform', open && 'rotate-180')"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>

    <!-- Dropdown -->
    <div
      v-if="open"
      role="listbox"
      :class="
        cn(
          'combobox-dropdown absolute z-50 mt-1 w-full rounded-md border shadow-md',
          'bg-[var(--background)] border-[var(--border)]'
        )
      "
    >
      <!-- Search input -->
      <div class="p-1 border-b border-[var(--border)]">
        <input
          ref="inputRef"
          v-model="query"
          type="text"
          :placeholder="placeholder"
          :class="
            cn(
              'combobox-input w-full rounded px-2 py-1.5 text-sm outline-none',
              'bg-transparent text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]'
            )
          "
          @keydown="onKeydown"
          autofocus
        />
      </div>

      <!-- Options list -->
      <ul class="combobox-list max-h-60 overflow-auto py-1">
        <li
          v-for="(option, index) in filtered"
          :key="option.value"
          role="option"
          :aria-selected="option.value === modelValue"
          :class="
            cn(
              'combobox-option flex cursor-pointer select-none items-center gap-2 px-3 py-1.5 text-sm',
              'text-[var(--foreground)]',
              activeIndex === index && 'bg-[var(--accent)] text-[var(--accent-foreground)]',
              option.value === modelValue && 'font-medium'
            )
          "
          @click="selectOption(option)"
          @mouseenter="activeIndex = index"
        >
          <svg
            v-if="option.value === modelValue"
            class="h-4 w-4 shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <span v-else class="h-4 w-4 shrink-0" />
          {{ option.label }}
        </li>
        <li v-if="filtered.length === 0" class="px-3 py-4 text-center text-sm text-[var(--muted-foreground)]">
          No results found.
        </li>
      </ul>
    </div>
  </div>
</template>
