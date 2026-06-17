<script setup lang="ts">
import { provide, inject, computed, type InjectionKey, type Ref } from "vue"
import { cn } from "@polyui/core/lib/utils"

type Direction = "ltr" | "rtl"

export const DIRECTION_KEY: InjectionKey<Ref<Direction>> = Symbol("direction")

export function useDirection(): Ref<Direction> {
  return inject(DIRECTION_KEY, computed(() => "ltr") as Ref<Direction>)
}

interface Props {
  dir?: Direction
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  dir: "ltr",
  class: undefined,
})

const dirRef = computed(() => props.dir)
provide(DIRECTION_KEY, dirRef)
</script>

<template>
  <div :dir="dir" :class="cn('direction-root', props.class)">
    <slot />
  </div>
</template>
