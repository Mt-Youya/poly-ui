<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    selected?: Date | null
    class?: string
    onSelect?: (date: Date) => void
    [key: string]: unknown
  }

  let {
    selected = $bindable(null),
    class: className,
    onSelect,
    ...rest
  }: Props = $props()

  let viewDate = $state(selected ? new Date(selected) : new Date())

  const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ]

  const year = $derived(viewDate.getFullYear())
  const month = $derived(viewDate.getMonth())
  const monthLabel = $derived(`${MONTHS[month]} ${year}`)

  const calendarDays = $derived.by(() => {
    const first = new Date(year, month, 1)
    const last = new Date(year, month + 1, 0)
    const days: (Date | null)[] = []
    for (let i = 0; i < first.getDay(); i++) days.push(null)
    for (let d = 1; d <= last.getDate(); d++) days.push(new Date(year, month, d))
    return days
  })

  function prevMonth() {
    viewDate = new Date(year, month - 1, 1)
  }

  function nextMonth() {
    viewDate = new Date(year, month + 1, 1)
  }

  function selectDate(date: Date) {
    selected = date
    onSelect?.(date)
  }

  function isSameDay(a: Date | null, b: Date | null) {
    if (!a || !b) return false
    return a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
  }

  function isToday(date: Date | null) {
    if (!date) return false
    return isSameDay(date, new Date())
  }
</script>

<div
  class={cn(
    "w-fit rounded-xl border border-border bg-background p-3 shadow-sm",
    className
  )}
  {...rest}
>
  <!-- Header -->
  <div class="mb-3 flex items-center justify-between">
    <button
      type="button"
      onclick={prevMonth}
      class="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      aria-label="Previous month"
    >
      ‹
    </button>
    <span class="text-sm font-medium text-foreground">{monthLabel}</span>
    <button
      type="button"
      onclick={nextMonth}
      class="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      aria-label="Next month"
    >
      ›
    </button>
  </div>

  <!-- Day headers -->
  <div class="mb-1 grid grid-cols-7 gap-1">
    {#each DAYS as day}
      <div class="flex h-8 w-8 items-center justify-center text-xs font-medium text-muted-foreground">
        {day}
      </div>
    {/each}
  </div>

  <!-- Days grid -->
  <div class="grid grid-cols-7 gap-1">
    {#each calendarDays as date}
      {#if date === null}
        <div class="h-8 w-8"></div>
      {:else}
        <button
          type="button"
          onclick={() => selectDate(date)}
          class={cn(
            "flex h-8 w-8 items-center justify-center rounded-md text-sm transition-colors",
            "hover:bg-accent hover:text-accent-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            isSameDay(date, selected) && "bg-primary text-primary-foreground hover:bg-primary/90",
            isToday(date) && !isSameDay(date, selected) && "border border-primary text-primary font-medium",
            !isSameDay(date, selected) && !isToday(date) && "text-foreground"
          )}
        >
          {date.getDate()}
        </button>
      {/if}
    {/each}
  </div>
</div>
