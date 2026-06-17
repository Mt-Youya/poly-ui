// @ts-nocheck — Vue TSX, docs display only
import { ref } from "vue"
import { Calendar } from "@polyui/vue/calendar"

export function CalendarBasic() {
  const date = ref<Date | undefined>(new Date())

  return (
    <div class="space-y-2 text-center">
      <Calendar
        mode="single"
        selected={date.value}
        onUpdate:selected={(d) => (date.value = d)}
        class="rounded-xl border border-border"
      />
      {date.value && <p class="text-sm text-muted-foreground">{date.value.toLocaleDateString("en-US")}</p>}
    </div>
  )
}

export function CalendarRange() {
  return (
    <div class="space-y-2 text-center">
      <Calendar mode="range" numberOfMonths={2} class="rounded-xl border border-border" />
    </div>
  )
}
