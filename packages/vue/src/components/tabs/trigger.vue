<script setup lang="ts">
import { TabsTrigger } from "reka-ui"
import { cn, tabsVariants } from "@polyui/core"
const { trigger } = tabsVariants()
const props = defineProps<{ value: string; class?: string }>()
</script>
<template>
  <TabsTrigger :value="props.value" :class="cn(trigger(), props.class)"><slot /></TabsTrigger>
</template>
