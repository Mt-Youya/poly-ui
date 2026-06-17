<script setup lang="ts">
import { SliderRange, SliderRoot, SliderThumb, SliderTrack } from "reka-ui"
import { cn, sliderVariants } from "@polyui/core"

const { root, track, range, thumb } = sliderVariants()
const props = defineProps<{ class?: string; defaultValue?: number[] }>()
</script>

<template>
  <SliderRoot v-bind="$attrs" :default-value="props.defaultValue ?? [50]" :class="cn(root(), props.class)">
    <SliderTrack :class="track()">
      <SliderRange :class="range()" />
    </SliderTrack>
    <SliderThumb v-for="(_, index) in props.defaultValue ?? [50]" :key="index" :class="thumb()" />
  </SliderRoot>
</template>
