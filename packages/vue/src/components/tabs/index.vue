<script setup lang="ts">
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "reka-ui"
import { cn, tabsVariants } from "@polyui/core"
const props = defineProps<{ defaultValue?: string; class?: string }>()
</script>
<template>
  <TabsRoot :default-value="props.defaultValue" :class="props.class"><slot /></TabsRoot>
</template>
