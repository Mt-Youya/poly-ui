<script setup lang="ts">
import { cn, avatarVariants } from "@polyui/core"

const { image } = avatarVariants()
const props = defineProps<{ class?: string }>()
</script>

<template>
  <img v-bind="$attrs" :class="cn(image(), props.class)" />
</template>
