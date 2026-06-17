<script setup lang="ts">
import { cn, alertVariants } from "@polyui/core"

const { description } = alertVariants()
const props = defineProps<{ class?: string }>()
</script>

<template>
  <div :class="cn(description(), props.class)"><slot /></div>
</template>
