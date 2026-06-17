<script setup lang="ts">
import { TooltipContent, TooltipPortal, TooltipProvider, TooltipRoot, TooltipTrigger } from "reka-ui"
import { cn, tooltipVariants } from "@polyui/core"

const { content } = tooltipVariants()
const props = defineProps<{ class?: string }>()
</script>

<template>
  <TooltipProvider>
    <TooltipRoot>
      <slot />
      <TooltipPortal>
        <TooltipContent :class="cn(content(), props.class)">
          <slot name="content" />
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  </TooltipProvider>
</template>
