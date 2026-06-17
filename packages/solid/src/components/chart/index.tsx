import { For, createMemo } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

export interface ChartDataItem {
  label: string
  value: number
  color?: string
}

export interface ChartProps {
  data: ChartDataItem[]
  class?: string
  height?: number
  showLabels?: boolean
  showValues?: boolean
  barRadius?: number
}

export function Chart(props: ChartProps) {
  const chartHeight = () => props.height ?? 200
  const barRadius = () => props.barRadius ?? 3
  const maxVal = createMemo(() => Math.max(...props.data.map((d) => d.value), 1))
  const count = createMemo(() => props.data.length)
  const totalWidth = 300
  const gap = 8
  const barWidth = createMemo(() => (count() === 0 ? 0 : (totalWidth - gap * (count() - 1)) / count()))
  const svgHeight = createMemo(() => chartHeight() + (props.showLabels ? 24 : 0) + (props.showValues ? 16 : 0))

  return (
    <div class={cn("w-full overflow-x-auto", props.class)}>
      <svg viewBox={`0 0 ${totalWidth} ${svgHeight()}`} class="w-full" role="img" aria-label="Bar chart">
        <For each={props.data}>
          {(item, i) => {
            const barH = () => (item.value / maxVal()) * chartHeight()
            const x = () => i() * (barWidth() + gap)
            const y = () => chartHeight() - barH()
            return (
              <>
                <rect
                  x={x()}
                  y={y()}
                  width={barWidth()}
                  height={barH()}
                  rx={barRadius()}
                  fill={item.color ?? "hsl(var(--primary))"}
                />
                {props.showValues && (
                  <text
                    x={x() + barWidth() / 2}
                    y={y() - 4}
                    text-anchor="middle"
                    font-size="10"
                    fill="currentColor"
                    class="fill-foreground"
                  >
                    {item.value}
                  </text>
                )}
                {props.showLabels && (
                  <text
                    x={x() + barWidth() / 2}
                    y={chartHeight() + 16}
                    text-anchor="middle"
                    font-size="10"
                    fill="currentColor"
                    class="fill-muted-foreground"
                  >
                    {item.label}
                  </text>
                )}
              </>
            )
          }}
        </For>
      </svg>
    </div>
  )
}
