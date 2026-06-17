<script setup lang="ts">
import { Check } from "lucide-vue-next"
import { CheckboxIndicator, CheckboxRoot } from "reka-ui"
import { cn, checkboxVariants } from "@polyui/core"

const props = defineProps<{ class?: string }>()
</script>

<template>
  <CheckboxRoot v-bind="$attrs" :class="cn(checkboxVariants(), props.class)">
    <CheckboxIndicator class="flex items-center justify-center text-current">
      <Check class="h-3.5 w-3.5" />
    </CheckboxIndicator>
  </CheckboxRoot>
</template>
