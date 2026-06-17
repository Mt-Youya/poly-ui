<script setup lang="ts">
import { cn, avatarVariants } from "@polyui/core"

const { fallback } = avatarVariants()
const props = defineProps<{ class?: string }>()
</script>

<template>
  <span :class="cn(fallback(), props.class)"><slot /></span>
</template>
