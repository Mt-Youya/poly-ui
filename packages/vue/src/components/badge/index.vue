<script setup lang="ts">
import { cn, badgeVariants } from "@polyui/core"
interface Props {
  variant?: "default" | "secondary" | "destructive" | "outline"
  class?: string
}
const props = withDefaults(defineProps<Props>(), { variant: "default" })
</script>
<template>
  <div :class="cn(badgeVariants({ variant: props.variant }), props.class)"><slot /></div>
</template>
