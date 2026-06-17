<script setup lang="ts">
import { cn, cardVariants } from "@polyui/core"
const { title } = cardVariants()
const props = defineProps<{ class?: string }>()
</script>
<template>
  <div :class="cn(title(), props.class)"><slot /></div>
</template>
