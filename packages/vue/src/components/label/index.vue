<script setup lang="ts">
import { cn, labelVariants } from "@polyui/core"
const props = defineProps<{ for?: string; class?: string }>()
</script>
<template>
  <label :for="props.for" :class="cn(labelVariants(), props.class)"><slot /></label>
</template>
