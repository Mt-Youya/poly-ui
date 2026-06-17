<script setup lang="ts">
import { TabsList } from "reka-ui"
import { cn, tabsVariants } from "@polyui/core"
const { list } = tabsVariants()
const props = defineProps<{ class?: string }>()
</script>
<template>
  <TabsList :class="cn(list(), props.class)"><slot /></TabsList>
</template>
