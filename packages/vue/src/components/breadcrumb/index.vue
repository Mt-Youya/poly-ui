<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"

export interface BreadcrumbItem {
  label: string
  href?: string
  current?: boolean
}

const props = withDefaults(
  defineProps<{
    items: BreadcrumbItem[]
    separator?: string
    class?: string
  }>(),
  {
    separator: "/",
  }
)
</script>

<template>
  <nav aria-label="Breadcrumb" :class="cn('flex', props.class)">
    <ol class="breadcrumb-list">
      <li
        v-for="(item, index) in props.items"
        :key="index"
        class="breadcrumb-item"
        :aria-current="item.current ? 'page' : undefined"
      >
        <a v-if="item.href && !item.current" :href="item.href" class="breadcrumb-link">
          {{ item.label }}
        </a>
        <span v-else class="breadcrumb-text" :class="{ 'breadcrumb-current': item.current }">
          {{ item.label }}
        </span>

        <span v-if="index < props.items.length - 1" class="breadcrumb-separator" aria-hidden="true">
          {{ props.separator }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.375rem;
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 0.875rem;
  color: var(--foreground);
}

.breadcrumb-item {
  display: flex;
  align-items: center;
  gap: 0.375rem;
}

.breadcrumb-link {
  color: var(--muted-foreground, var(--foreground));
  text-decoration: none;
  transition: color 0.2s;
  opacity: 0.7;
}

.breadcrumb-link:hover {
  color: var(--foreground);
  opacity: 1;
}

.breadcrumb-text {
  color: var(--muted-foreground, var(--foreground));
  opacity: 0.7;
}

.breadcrumb-current {
  color: var(--foreground);
  font-weight: 500;
  opacity: 1;
}

.breadcrumb-separator {
  color: var(--muted-foreground, var(--foreground));
  opacity: 0.4;
  user-select: none;
}
</style>
