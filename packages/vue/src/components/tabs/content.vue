<script setup lang="ts">
import { TabsContent } from "reka-ui"
import { cn, tabsVariants } from "@polyui/core"
const { content } = tabsVariants()
const props = defineProps<{ value: string; class?: string }>()
</script>
<template>
  <TabsContent :value="props.value" :class="cn(content(), props.class)"><slot /></TabsContent>
</template>
