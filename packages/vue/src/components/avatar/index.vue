<script setup lang="ts">
import { cn, avatarVariants } from "@polyui/core"
const { root } = avatarVariants()
const props = defineProps<{ class?: string }>()
</script>
<template>
  <span :class="cn(root(), props.class)"><slot /></span>
</template>
