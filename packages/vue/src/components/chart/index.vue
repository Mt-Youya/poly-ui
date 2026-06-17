<script setup lang="ts">
import { computed } from "vue"
import { cn } from "@polyui/core/lib/utils"

export interface ChartDataItem {
  label: string
  value: number
}

const props = withDefaults(
  defineProps<{
    data: ChartDataItem[]
    width?: number
    height?: number
    color?: string
    class?: string
  }>(),
  {
    width: 400,
    height: 240,
    color: "var(--primary)",
  }
)

const PADDING = { top: 20, right: 16, bottom: 48, left: 48 }

const chartWidth = computed(() => props.width - PADDING.left - PADDING.right)
const chartHeight = computed(() => props.height - PADDING.top - PADDING.bottom)

const maxValue = computed(() => (props.data.length ? Math.max(...props.data.map((d) => d.value), 0) : 1))

const barWidth = computed(() => {
  if (!props.data.length) return 0
  return (chartWidth.value / props.data.length) * 0.6
})

const barGap = computed(() => {
  if (!props.data.length) return 0
  return chartWidth.value / props.data.length
})

interface Bar {
  x: number
  y: number
  width: number
  height: number
  label: string
  value: number
}

const bars = computed<Bar[]>(() =>
  props.data.map((item, i) => {
    const barH = maxValue.value > 0 ? (item.value / maxValue.value) * chartHeight.value : 0
    const x = PADDING.left + i * barGap.value + (barGap.value - barWidth.value) / 2
    const y = PADDING.top + chartHeight.value - barH
    return {
      x,
      y,
      width: barWidth.value,
      height: barH,
      label: item.label,
      value: item.value,
    }
  })
)

// Y-axis ticks (5 steps)
const yTicks = computed(() => {
  const steps = 4
  return Array.from({ length: steps + 1 }, (_, i) => {
    const val = (maxValue.value / steps) * i
    const y = PADDING.top + chartHeight.value - (val / maxValue.value) * chartHeight.value
    return { val: Math.round(val), y }
  })
})
</script>

<template>
  <div :class="cn('chart-wrapper', props.class)">
    <svg :width="props.width" :height="props.height" role="img" aria-label="Bar chart" class="chart-svg">
      <!-- Y-axis gridlines and labels -->
      <g class="chart-y-axis">
        <line
          v-for="tick in yTicks"
          :key="tick.val"
          :x1="PADDING.left"
          :y1="tick.y"
          :x2="PADDING.left + chartWidth"
          :y2="tick.y"
          stroke="var(--border)"
          stroke-width="1"
          stroke-dasharray="4 2"
        />
        <text
          v-for="tick in yTicks"
          :key="`label-${tick.val}`"
          :x="PADDING.left - 8"
          :y="tick.y + 4"
          text-anchor="end"
          class="chart-tick-label"
        >
          {{ tick.val }}
        </text>
      </g>

      <!-- Bars -->
      <g class="chart-bars">
        <rect
          v-for="(bar, i) in bars"
          :key="i"
          :x="bar.x"
          :y="bar.y"
          :width="bar.width"
          :height="bar.height"
          :fill="props.color"
          rx="3"
          class="chart-bar"
        >
          <title>{{ bar.label }}: {{ bar.value }}</title>
        </rect>
      </g>

      <!-- X-axis labels -->
      <g class="chart-x-axis">
        <text
          v-for="(bar, i) in bars"
          :key="i"
          :x="bar.x + bar.width / 2"
          :y="PADDING.top + chartHeight + 20"
          text-anchor="middle"
          class="chart-tick-label"
        >
          {{ bar.label }}
        </text>
      </g>

      <!-- Axes -->
      <line
        :x1="PADDING.left"
        :y1="PADDING.top"
        :x2="PADDING.left"
        :y2="PADDING.top + chartHeight"
        stroke="var(--border)"
        stroke-width="1"
      />
      <line
        :x1="PADDING.left"
        :y1="PADDING.top + chartHeight"
        :x2="PADDING.left + chartWidth"
        :y2="PADDING.top + chartHeight"
        stroke="var(--border)"
        stroke-width="1"
      />
    </svg>
  </div>
</template>

<style scoped>
.chart-wrapper {
  display: inline-block;
  overflow: visible;
}

.chart-svg {
  display: block;
}

.chart-tick-label {
  font-size: 11px;
  fill: var(--muted-foreground, var(--foreground));
  opacity: 0.7;
  font-family: inherit;
}

.chart-bar {
  transition: opacity 0.15s;
  cursor: default;
}

.chart-bar:hover {
  opacity: 0.8;
}
</style>
