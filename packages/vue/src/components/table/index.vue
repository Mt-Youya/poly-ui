<script setup lang="ts">
import { cn } from "@polyui/core/lib/utils"

interface Props {
  class?: string
}

const props = defineProps<Props>()
</script>

<template>
  <div class="table-wrapper">
    <table :class="cn('table', props.class)">
      <slot />
    </table>
  </div>
</template>

<script lang="ts">
import { defineComponent, h } from "vue"
import { cn } from "@polyui/core/lib/utils"

export const TableHeader = defineComponent({
  name: "TableHeader",
  props: {
    class: String,
  },
  setup(props, { slots }) {
    return () => h("thead", { class: cn("table-header", props.class) }, slots.default?.())
  },
})

export const TableBody = defineComponent({
  name: "TableBody",
  props: {
    class: String,
  },
  setup(props, { slots }) {
    return () => h("tbody", { class: cn("table-body", props.class) }, slots.default?.())
  },
})

export const TableFooter = defineComponent({
  name: "TableFooter",
  props: {
    class: String,
  },
  setup(props, { slots }) {
    return () => h("tfoot", { class: cn("table-footer", props.class) }, slots.default?.())
  },
})

export const TableRow = defineComponent({
  name: "TableRow",
  props: {
    class: String,
  },
  setup(props, { slots }) {
    return () => h("tr", { class: cn("table-row", props.class) }, slots.default?.())
  },
})

export const TableHead = defineComponent({
  name: "TableHead",
  props: {
    class: String,
  },
  setup(props, { slots }) {
    return () => h("th", { class: cn("table-head", props.class) }, slots.default?.())
  },
})

export const TableCell = defineComponent({
  name: "TableCell",
  props: {
    class: String,
  },
  setup(props, { slots }) {
    return () => h("td", { class: cn("table-cell", props.class) }, slots.default?.())
  },
})
</script>

<style>
/* Unscoped so sub-components (defined in <script lang="ts">) can pick up these styles */
.table-wrapper {
  width: 100%;
  overflow-x: auto;
  border-radius: var(--radius, 0.5rem);
  border: 1px solid var(--border);
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
  color: var(--foreground);
  caption-side: bottom;
}

.table-header {
  border-bottom: 1px solid var(--border);
  background-color: color-mix(in srgb, var(--foreground) 3%, var(--background));
}

.table-head {
  padding: 0.75rem 1rem;
  text-align: left;
  font-weight: 600;
  font-size: 0.8125rem;
  color: var(--muted-foreground, color-mix(in srgb, var(--foreground) 60%, transparent));
  white-space: nowrap;
  vertical-align: middle;
}

.table-head:first-child {
  border-top-left-radius: var(--radius, 0.5rem);
}

.table-head:last-child {
  border-top-right-radius: var(--radius, 0.5rem);
}

.table-body .table-row:last-child {
  border-bottom: none;
}

.table-row {
  border-bottom: 1px solid var(--border);
  transition: background-color 0.1s ease;
}

.table-body .table-row:hover {
  background-color: color-mix(in srgb, var(--foreground) 3%, transparent);
}

.table-cell {
  padding: 0.875rem 1rem;
  vertical-align: middle;
  color: var(--foreground);
}

.table-footer {
  border-top: 1px solid var(--border);
  background-color: color-mix(in srgb, var(--foreground) 3%, var(--background));
  font-weight: 500;
}

.table-footer .table-cell {
  color: var(--muted-foreground, color-mix(in srgb, var(--foreground) 60%, transparent));
  font-size: 0.8125rem;
}
</style>
