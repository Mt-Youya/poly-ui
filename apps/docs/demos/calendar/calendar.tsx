"use client"

import { useState } from "react"
import { Calendar } from "@polyui/react/calendar"

export function CalendarBasic() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  return (
    <div className="space-y-2 text-center">
      <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-xl border border-border" />
      {date && <p className="text-sm text-muted-foreground">{date.toLocaleDateString("en-US")}</p>}
    </div>
  )
}

export function CalendarRange() {
  return (
    <div className="space-y-2 text-center">
      <Calendar mode="range" numberOfMonths={2} className="rounded-xl border border-border" />
    </div>
  )
}
