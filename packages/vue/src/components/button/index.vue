<script setup lang="ts">
import { cn, buttonVariants } from "@polyui/core"
import type { VariantProps } from "@polyui/core"
import type { ButtonHTMLAttributes } from "vue"

interface Props extends /* @vue-ignore */ ButtonHTMLAttributes {
  variant?: VariantProps<typeof buttonVariants>["variant"]
  size?: VariantProps<typeof buttonVariants>["size"]
  class?: string
}
const props = withDefaults(defineProps<Props>(), {
  variant: "default",
  size: "default",
})
</script>

<template>
  <button v-bind="$attrs" :class="cn(buttonVariants({ variant: props.variant, size: props.size }), props.class)">
    <slot />
  </button>
</template>
