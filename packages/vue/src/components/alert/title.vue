<script setup lang="ts">
import { cn, alertVariants } from "@polyui/core"

const { title } = alertVariants()
const props = defineProps<{ class?: string }>()
</script>

<template>
  <h5 :class="cn(title(), props.class)"><slot /></h5>
</template>
