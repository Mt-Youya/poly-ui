<script setup lang="ts">
import { cn, skeletonVariants } from "@polyui/core"
const props = defineProps<{ class?: string }>()
</script>
<template>
  <div :class="cn(skeletonVariants(), props.class)" />
</template>
