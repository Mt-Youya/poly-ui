<script setup lang="ts">
import { PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from "reka-ui"
import { cn, popoverVariants } from "@polyui/core"

const { content } = popoverVariants()
const props = defineProps<{ class?: string }>()
</script>

<template>
  <PopoverRoot>
    <slot />
    <PopoverPortal>
      <PopoverContent :class="cn(content(), props.class)">
        <slot name="content" />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
