<script setup lang="ts">
import { cn, separatorVariants } from "@polyui/core"
const props = defineProps<{ orientation?: "horizontal" | "vertical"; decorative?: boolean; class?: string }>()
</script>
<template>
  <div
    :role="props.decorative ? 'none' : 'separator'"
    :class="cn(separatorVariants({ orientation: props.orientation ?? 'horizontal' }), props.class)"
  />
</template>
