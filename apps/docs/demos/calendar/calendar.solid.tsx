// @ts-nocheck
import { createSignal } from "solid-js"
import { Calendar } from "@polyui/solid/calendar"

export function CalendarBasic() {
  const [date, setDate] = createSignal<Date | undefined>(new Date())

  return (
    <div class="space-y-2 text-center">
      <Calendar mode="single" selected={date()} onSelect={setDate} class="rounded-xl border border-border" />
      {date() && <p class="text-sm text-muted-foreground">{date()!.toLocaleDateString("en-US")}</p>}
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
