<script setup lang="ts">
import { cn, cardVariants } from "@polyui/core"
const { root } = cardVariants()
const props = defineProps<{ class?: string }>()
</script>
<template>
  <div :class="cn(root(), props.class)"><slot /></div>
</template>
