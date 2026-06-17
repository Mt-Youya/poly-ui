<script setup lang="ts">
import { cn, cardVariants } from "@polyui/core"

const { description } = cardVariants()
const props = defineProps<{ class?: string }>()
</script>

<template>
  <div :class="cn(description(), props.class)"><slot /></div>
</template>
