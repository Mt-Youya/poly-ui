<script setup lang="ts">
import { cn, inputVariants } from "@polyui/core"
const props = defineProps<{ class?: string; modelValue?: string }>()
const emit = defineEmits<{ "update:modelValue": [value: string] }>()
</script>
<template>
  <input
    v-bind="$attrs"
    :value="props.modelValue"
    :class="cn(inputVariants(), props.class)"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>
