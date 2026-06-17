<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface ChartDataItem {
    label: string
    value: number
    color?: string
  }

  interface Props {
    data: ChartDataItem[]
    height?: number
    barColor?: string
    showValues?: boolean
    class?: string
    [key: string]: unknown
  }

  let {
    data = [],
    height = 200,
    barColor = "hsl(var(--primary))",
    showValues = true,
    class: className,
    ...rest
  }: Props = $props()

  const padding = { top: 20, right: 10, bottom: 40, left: 40 }
  const svgWidth = 400

  const maxValue = $derived(Math.max(...data.map((d) => d.value), 1))

  const innerWidth = $derived(svgWidth - padding.left - padding.right)
  const innerHeight = $derived(height - padding.top - padding.bottom)

  const barWidth = $derived(data.length > 0 ? (innerWidth / data.length) * 0.6 : 0)
  const barGap = $derived(data.length > 0 ? innerWidth / data.length : 0)

  const yTicks = $derived(
    [0, 0.25, 0.5, 0.75, 1].map((t) => ({
      value: Math.round(maxValue * t),
      y: innerHeight - innerHeight * t,
    }))
  )
</script>

<div class={cn("w-full overflow-x-auto", className)} {...rest}>
  <svg
    viewBox="0 0 {svgWidth} {height}"
    width="100%"
    height={height}
    aria-label="Bar chart"
    role="img"
  >
    <g transform="translate({padding.left},{padding.top})">
      <!-- Y axis ticks -->
      {#each yTicks as tick}
        <line
          x1={0}
          y1={tick.y}
          x2={innerWidth}
          y2={tick.y}
          stroke="hsl(var(--border))"
          stroke-width="1"
        />
        <text
          x={-6}
          y={tick.y}
          text-anchor="end"
          dominant-baseline="middle"
          font-size="10"
          fill="hsl(var(--muted-foreground))"
        >
          {tick.value}
        </text>
      {/each}

      <!-- Bars -->
      {#each data as item, i}
        {@const barH = (item.value / maxValue) * innerHeight}
        {@const x = i * barGap + (barGap - barWidth) / 2}
        {@const y = innerHeight - barH}
        <rect
          {x}
          {y}
          width={barWidth}
          height={barH}
          fill={item.color ?? barColor}
          rx="3"
        />
        {#if showValues}
          <text
            x={x + barWidth / 2}
            y={y - 4}
            text-anchor="middle"
            font-size="10"
            fill="hsl(var(--foreground))"
          >
            {item.value}
          </text>
        {/if}
        <text
          x={x + barWidth / 2}
          y={innerHeight + 14}
          text-anchor="middle"
          font-size="10"
          fill="hsl(var(--muted-foreground))"
        >
          {item.label}
        </text>
      {/each}
    </g>
  </svg>
</div>
