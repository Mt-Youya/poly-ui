<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"
import { computed } from "vue"

interface Props {
  collapsed?: boolean
  width?: string
  collapsedWidth?: string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  collapsed: false,
  width: "240px",
  collapsedWidth: "64px",
})

const emit = defineEmits<{
  "update:collapsed": [value: boolean]
}>()

const currentWidth = computed(() => (props.collapsed ? props.collapsedWidth : props.width))

function toggleCollapsed() {
  emit("update:collapsed", !props.collapsed)
}

defineExpose({ toggleCollapsed })
</script>

<template>
  <aside
    :class="cn('sidebar', { 'sidebar--collapsed': props.collapsed }, props.class)"
    :style="{ width: currentWidth, minWidth: currentWidth }"
  >
    <!-- Header slot -->
    <div v-if="$slots.header" class="sidebar-header">
      <slot name="header" :collapsed="props.collapsed" />
    </div>

    <!-- Main nav items -->
    <nav class="sidebar-nav">
      <slot :collapsed="props.collapsed" />
    </nav>

    <!-- Footer slot -->
    <div v-if="$slots.footer" class="sidebar-footer">
      <slot name="footer" :collapsed="props.collapsed" />
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--background);
  border-right: 1px solid var(--border);
  overflow: hidden;
  transition:
    width 0.25s cubic-bezier(0.4, 0, 0.2, 1),
    min-width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;
}

.sidebar-header {
  display: flex;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid var(--border);
  min-height: 3.5rem;
  overflow: hidden;
  flex-shrink: 0;
}

.sidebar-nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.75rem 0.5rem;
  overflow-y: auto;
  overflow-x: hidden;
}

.sidebar-nav::-webkit-scrollbar {
  width: 4px;
}

.sidebar-nav::-webkit-scrollbar-track {
  background: transparent;
}

.sidebar-nav::-webkit-scrollbar-thumb {
  background-color: var(--border);
  border-radius: 9999px;
}

.sidebar-footer {
  display: flex;
  align-items: center;
  padding: 1rem;
  border-top: 1px solid var(--border);
  min-height: 3.5rem;
  overflow: hidden;
  flex-shrink: 0;
}

/* Collapsed state — text content fades out via overflow hidden + width transition */
.sidebar--collapsed .sidebar-header,
.sidebar--collapsed .sidebar-footer {
  justify-content: center;
  padding: 1rem 0.5rem;
}

.sidebar--collapsed .sidebar-nav {
  align-items: center;
  padding: 0.75rem 0.25rem;
}
</style>
