<script setup lang="ts">
import { cn } from "@polyui/core"
const props = defineProps<{ value?: number; class?: string }>()
</script>
<template>
  <div :class="cn('relative h-2 w-full overflow-hidden rounded-full bg-primary/20', props.class)">
    <div class="h-full bg-primary transition-all" :style="{ transform: `translateX(-${100 - (props.value ?? 0)}%)` }" />
  </div>
</template>
