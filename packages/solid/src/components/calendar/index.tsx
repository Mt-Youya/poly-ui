import { createSignal, createMemo, For, Show } from "solid-js"
import type { JSX } from "solid-js"
import { cn } from "@polyui/core/lib/utils"

const DAYS_SHORT = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

export interface CalendarProps {
  class?: string
  value?: Date
  onValueChange?: (date: Date) => void
  disabledDates?: (date: Date) => boolean
  minDate?: Date
  maxDate?: Date
}

export function Calendar(props: CalendarProps) {
  const today = new Date()
  const [viewYear, setViewYear] = createSignal(props.value ? props.value.getFullYear() : today.getFullYear())
  const [viewMonth, setViewMonth] = createSignal(props.value ? props.value.getMonth() : today.getMonth())
  const [selected, setSelected] = createSignal<Date | undefined>(props.value)

  const firstDayOfMonth = createMemo(() => new Date(viewYear(), viewMonth(), 1).getDay())
  const daysInMonth = createMemo(() => new Date(viewYear(), viewMonth() + 1, 0).getDate())

  const cells = createMemo(() => {
    const blanks: null[] = Array(firstDayOfMonth()).fill(null)
    const days = Array.from({ length: daysInMonth() }, (_, i) => i + 1)
    return [...blanks, ...days] as (number | null)[]
  })

  function prevMonth() {
    if (viewMonth() === 0) {
      setViewMonth(11)
      setViewYear((y) => y - 1)
    } else {
      setViewMonth((m) => m - 1)
    }
  }

  function nextMonth() {
    if (viewMonth() === 11) {
      setViewMonth(0)
      setViewYear((y) => y + 1)
    } else {
      setViewMonth((m) => m + 1)
    }
  }

  function selectDay(day: number) {
    const d = new Date(viewYear(), viewMonth(), day)
    setSelected(d)
    props.onValueChange?.(d)
  }

  function isSelected(day: number) {
    const s = selected()
    if (!s) return false
    return s.getFullYear() === viewYear() && s.getMonth() === viewMonth() && s.getDate() === day
  }

  function isToday(day: number) {
    return today.getFullYear() === viewYear() && today.getMonth() === viewMonth() && today.getDate() === day
  }

  function isDisabled(day: number) {
    const d = new Date(viewYear(), viewMonth(), day)
    if (props.disabledDates?.(d)) return true
    if (props.minDate && d < props.minDate) return true
    if (props.maxDate && d > props.maxDate) return true
    return false
  }

  return (
    <div class={cn("p-3 w-fit select-none", props.class)}>
      {/* Header */}
      <div class="flex items-center justify-between mb-2">
        <button
          onClick={prevMonth}
          class="inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground"
          aria-label="Previous month"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <span class="text-sm font-medium">
          {MONTHS[viewMonth()]} {viewYear()}
        </span>
        <button
          onClick={nextMonth}
          class="inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground"
          aria-label="Next month"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
      {/* Day headers */}
      <div class="grid grid-cols-7 mb-1">
        <For each={DAYS_SHORT}>
          {(d) => (
            <div class="text-center text-xs text-muted-foreground font-medium py-1 w-8 h-8 flex items-center justify-center">
              {d}
            </div>
          )}
        </For>
      </div>
      {/* Day cells */}
      <div class="grid grid-cols-7 gap-y-0.5">
        <For each={cells()}>
          {(day) => (
            <Show when={day !== null} fallback={<div class="w-8 h-8" />}>
              <button
                onClick={() => !isDisabled(day as number) && selectDay(day as number)}
                disabled={isDisabled(day as number)}
                class={cn(
                  "h-8 w-8 rounded-md text-sm flex items-center justify-center transition-colors mx-auto",
                  isSelected(day as number) && "bg-primary text-primary-foreground font-medium",
                  !isSelected(day as number) &&
                    isToday(day as number) &&
                    "bg-accent text-accent-foreground font-semibold",
                  !isSelected(day as number) &&
                    !isToday(day as number) &&
                    "hover:bg-accent hover:text-accent-foreground",
                  isDisabled(day as number) && "opacity-50 cursor-not-allowed pointer-events-none"
                )}
              >
                {day}
              </button>
            </Show>
          )}
        </For>
      </div>
    </div>
  )
}
