<script setup lang="ts">
import { cn, cardVariants } from "@polyui/core"
const { header } = cardVariants()
const props = defineProps<{ class?: string }>()
</script>
<template>
  <div :class="cn(header(), props.class)"><slot /></div>
</template>
