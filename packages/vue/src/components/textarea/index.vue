<script setup lang="ts">
import { cn, textareaVariants } from "@polyui/core"

const props = defineProps<{ class?: string; modelValue?: string }>()
const emit = defineEmits<{ "update:modelValue": [value: string] }>()
</script>

<template>
  <textarea
    v-bind="$attrs"
    :value="props.modelValue"
    :class="cn(textareaVariants(), props.class)"
    @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
  />
</template>
