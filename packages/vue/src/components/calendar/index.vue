<script setup lang="ts">
import { ref, computed } from "vue"
import { cn } from "@polyui/core/lib/utils"

const props = withDefaults(
  defineProps<{
    modelValue?: Date
    month?: number
    year?: number
    class?: string
  }>(),
  {}
)

const emit = defineEmits<{
  "update:modelValue": [value: Date]
}>()

const today = new Date()

const currentMonth = ref(props.month !== undefined ? props.month : today.getMonth())
const currentYear = ref(props.year !== undefined ? props.year : today.getFullYear())

const DAYS_OF_WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

const MONTH_NAMES = [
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

const calendarDays = computed(() => {
  const year = currentYear.value
  const month = currentMonth.value

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrevMonth = new Date(year, month, 0).getDate()

  const days: { date: Date; inMonth: boolean }[] = []

  // Previous month trailing days
  for (let i = firstDay - 1; i >= 0; i--) {
    days.push({
      date: new Date(year, month - 1, daysInPrevMonth - i),
      inMonth: false,
    })
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    days.push({
      date: new Date(year, month, d),
      inMonth: true,
    })
  }

  // Next month leading days to fill grid (always 6 rows)
  const remaining = 42 - days.length
  for (let d = 1; d <= remaining; d++) {
    days.push({
      date: new Date(year, month + 1, d),
      inMonth: false,
    })
  }

  return days
})

function prevMonth() {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value -= 1
  } else {
    currentMonth.value -= 1
  }
}

function nextMonth() {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value += 1
  } else {
    currentMonth.value += 1
  }
}

function selectDate(date: Date) {
  emit("update:modelValue", date)
}

function isSelected(date: Date): boolean {
  if (!props.modelValue) return false
  return (
    date.getFullYear() === props.modelValue.getFullYear() &&
    date.getMonth() === props.modelValue.getMonth() &&
    date.getDate() === props.modelValue.getDate()
  )
}

function isToday(date: Date): boolean {
  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  )
}

defineExpose({ prevMonth, nextMonth, selectDate })
</script>

<template>
  <div :class="cn('calendar', props.class)">
    <!-- Header -->
    <div class="calendar-header">
      <button type="button" class="calendar-nav-btn" aria-label="Previous month" @click="prevMonth">&#8249;</button>
      <span class="calendar-title"> {{ MONTH_NAMES[currentMonth] }} {{ currentYear }} </span>
      <button type="button" class="calendar-nav-btn" aria-label="Next month" @click="nextMonth">&#8250;</button>
    </div>

    <!-- Day-of-week labels -->
    <div class="calendar-grid">
      <div v-for="day in DAYS_OF_WEEK" :key="day" class="calendar-dow">
        {{ day }}
      </div>

      <!-- Date cells -->
      <button
        v-for="(cell, i) in calendarDays"
        :key="i"
        type="button"
        class="calendar-day"
        :class="{
          'calendar-day--outside': !cell.inMonth,
          'calendar-day--today': isToday(cell.date),
          'calendar-day--selected': isSelected(cell.date),
        }"
        @click="selectDate(cell.date)"
      >
        {{ cell.date.getDate() }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.calendar {
  display: inline-flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  background-color: var(--background, #fff);
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  user-select: none;
  min-width: 280px;
}

.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.calendar-title {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--foreground);
}

.calendar-nav-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  font-size: 1.25rem;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 0.375rem;
  color: var(--foreground);
  cursor: pointer;
  transition: background 0.15s;
  line-height: 1;
}

.calendar-nav-btn:hover {
  background-color: var(--accent, rgba(0, 0, 0, 0.05));
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
}

.calendar-dow {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 2rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--muted-foreground, var(--foreground));
  opacity: 0.6;
}

.calendar-day {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 2rem;
  font-size: 0.875rem;
  background: transparent;
  border: none;
  border-radius: 0.375rem;
  color: var(--foreground);
  cursor: pointer;
  transition:
    background 0.15s,
    color 0.15s;
}

.calendar-day:hover {
  background-color: var(--accent, rgba(0, 0, 0, 0.05));
}

.calendar-day--outside {
  opacity: 0.3;
}

.calendar-day--today {
  border: 1px solid var(--primary);
  font-weight: 600;
}

.calendar-day--selected {
  background-color: var(--primary);
  color: var(--primary-foreground, #fff);
  font-weight: 600;
}

.calendar-day--selected:hover {
  background-color: var(--primary);
  opacity: 0.9;
}
</style>
