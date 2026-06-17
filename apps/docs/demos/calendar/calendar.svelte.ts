export const CalendarBasic = `<script lang="ts">
  import { Calendar } from "@polyui/svelte/calendar"

  let date = $state<Date | undefined>(new Date())
</script>

<div class="space-y-2 text-center">
  <Calendar
    mode="single"
    selected={date}
    onSelect={(d) => (date = d)}
    class="rounded-xl border border-border"
  />
  {#if date}
    <p class="text-sm text-muted-foreground">
      {date.toLocaleDateString("en-US")}
    </p>
  {/if}
</div>`

export const CalendarRange = `<script lang="ts">
  import { Calendar } from "@polyui/svelte/calendar"
</script>

<div class="space-y-2 text-center">
  <Calendar
    mode="range"
    numberOfMonths={2}
    class="rounded-xl border border-border"
  />
</div>`
