<script setup lang="ts">
import { cn } from "@polyui/core"
import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogOverlay as RekaOverlay,
  DialogContent as RekaContent,
  DialogTitle as RekaTitle,
  DialogDescription as RekaDescription,
  DialogClose as RekaClose,
} from "reka-ui"
const props = defineProps<{ class?: string }>()
</script>
<template>
  <DialogRoot>
    <slot />
  </DialogRoot>
</template>
