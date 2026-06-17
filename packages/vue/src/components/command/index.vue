<script setup lang="ts">
import { ref, computed } from "vue"
import { cn } from "@polyui/core/lib/utils"

interface CommandItem {
  label: string
  value: string
  group?: string
}

interface Props {
  items: CommandItem[]
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: "Type a command or search...",
})

const emit = defineEmits<{
  select: [value: string]
}>()

const query = ref("")
const activeIndex = ref(0)

const filtered = computed(() => {
  const q = query.value.toLowerCase().trim()
  if (!q) return props.items
  return props.items.filter((item) => item.label.toLowerCase().includes(q))
})

const groups = computed(() => {
  const map = new Map<string, CommandItem[]>()
  for (const item of filtered.value) {
    const key = item.group ?? ""
    if (!map.has(key)) map.set(key, [])
    map.get(key)!.push(item)
  }
  return map
})

const flatFiltered = computed(() => filtered.value)

function selectItem(item: CommandItem) {
  emit("select", item.value)
  query.value = ""
}

function onKeydown(e: KeyboardEvent) {
  const total = flatFiltered.value.length
  if (e.key === "ArrowDown") {
    e.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % total
  } else if (e.key === "ArrowUp") {
    e.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + total) % total
  } else if (e.key === "Enter") {
    e.preventDefault()
    const item = flatFiltered.value[activeIndex.value]
    if (item) selectItem(item)
  }
}

function getGlobalIndex(group: string, localIndex: number): number {
  let offset = 0
  for (const [key, items] of groups.value) {
    if (key === group) return offset + localIndex
    offset += items.length
  }
  return localIndex
}

defineExpose({ query })
</script>

<template>
  <div
    :class="
      cn(
        'command-root flex flex-col w-full rounded-lg border overflow-hidden',
        'bg-[var(--background)] border-[var(--border)] shadow-md'
      )
    "
    role="dialog"
    aria-label="Command palette"
  >
    <!-- Search input -->
    <div class="flex items-center border-b border-[var(--border)] px-3">
      <svg
        class="h-4 w-4 shrink-0 opacity-50 text-[var(--foreground)]"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        v-model="query"
        type="text"
        :placeholder="placeholder"
        :class="
          cn(
            'command-input flex h-11 w-full bg-transparent py-3 px-2 text-sm outline-none',
            'text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]'
          )
        "
        role="combobox"
        aria-expanded="true"
        aria-autocomplete="list"
        @keydown="onKeydown"
      />
    </div>

    <!-- Results -->
    <div class="command-list max-h-[300px] overflow-y-auto overflow-x-hidden py-1" role="listbox">
      <template v-if="filtered.length > 0">
        <template v-for="[groupName, groupItems] in groups" :key="groupName">
          <!-- Group heading -->
          <div
            v-if="groupName"
            :class="cn('command-group-heading px-2 py-1.5 text-xs font-medium', 'text-[var(--muted-foreground)]')"
          >
            {{ groupName }}
          </div>

          <!-- Items -->
          <div
            v-for="(item, localIdx) in groupItems"
            :key="item.value"
            role="option"
            :aria-selected="activeIndex === getGlobalIndex(groupName, localIdx)"
            :class="
              cn(
                'command-item relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none',
                'text-[var(--foreground)]',
                activeIndex === getGlobalIndex(groupName, localIdx) &&
                  'bg-[var(--accent)] text-[var(--accent-foreground)]'
              )
            "
            @click="selectItem(item)"
            @mouseenter="activeIndex = getGlobalIndex(groupName, localIdx)"
          >
            {{ item.label }}
          </div>
        </template>
      </template>

      <div v-else class="command-empty py-6 text-center text-sm text-[var(--muted-foreground)]">No results found.</div>
    </div>
  </div>
</template>
