<script setup lang="ts">
import { cn } from "@polyui/core"
const props = defineProps<{ variant?: "default" | "destructive"; class?: string }>()
const variantClass =
  props.variant === "destructive"
    ? "border-destructive/50 text-destructive dark:border-destructive"
    : "bg-background text-foreground"
</script>

<template>
  <div role="alert" :class="cn('relative w-full rounded-lg border px-4 py-3 text-sm', variantClass, props.class)">
    <slot />
  </div>
</template>
