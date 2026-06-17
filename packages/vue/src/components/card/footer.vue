<script setup lang="ts">
import { cn, cardVariants } from "@polyui/core"

const { footer } = cardVariants()
const props = defineProps<{ class?: string }>()
</script>

<template>
  <div :class="cn(footer(), props.class)"><slot /></div>
</template>
