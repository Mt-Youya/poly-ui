<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from "reka-ui"
import { cn, switchVariants } from "@polyui/core"

const { root, thumb } = switchVariants()
const props = defineProps<{ class?: string }>()
</script>

<template>
  <SwitchRoot v-bind="$attrs" :class="cn(root(), props.class)">
    <SwitchThumb :class="thumb()" />
  </SwitchRoot>
</template>
