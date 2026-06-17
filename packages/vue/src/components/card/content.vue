<script setup lang="ts">
import { cn, cardVariants } from "@polyui/core"
const { content } = cardVariants()
const props = defineProps<{ class?: string }>()
</script>
<template>
  <div :class="cn(content(), props.class)"><slot /></div>
</template>
