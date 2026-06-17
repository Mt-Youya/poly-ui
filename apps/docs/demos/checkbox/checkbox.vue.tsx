// @ts-nocheck — Vue TSX, docs display only
import { ref } from "vue"
import { Checkbox } from "@polyui/vue/checkbox"
import { Label } from "@polyui/vue/label"
import { Badge } from "@polyui/vue/badge"
import { Button } from "@polyui/vue/button"
import {
  AppleIcon,
  CherryIcon,
  GrapeIcon,
  CodeIcon,
  ChartPieIcon,
  PaletteIcon,
  HeartIcon,
  StarIcon,
  CircleIcon,
  CircleCheckIcon,
} from "lucide-vue-next"
import { cn } from "@polyui/core/lib/utils"

export function CheckboxBasic() {
  return (
    <div class="flex items-center gap-2">
      <Checkbox id="basic" />
      <Label for="basic">Accept terms and conditions</Label>
    </div>
  )
}

export function CheckboxSizes() {
  return (
    <div class="flex items-center gap-3">
      <Checkbox default-checked aria-label="Size default" />
      <Checkbox class="size-5" default-checked aria-label="Size medium" />
      <Checkbox class="size-6" default-checked aria-label="Size large" />
    </div>
  )
}

export function CheckboxDescription() {
  return (
    <div class="flex items-start gap-2">
      <Checkbox id="desc" default-checked class="mt-0.5" />
      <div class="grid gap-1.5">
        <Label for="desc" class="leading-4">
          Accept terms and conditions
        </Label>
        <p class="text-muted-foreground text-xs">By clicking this checkbox, you agree to the terms and conditions.</p>
      </div>
    </div>
  )
}

export function CheckboxHorizontalGroup() {
  const technologies = ["React", "Next.js", "Remix"]

  return (
    <div class="space-y-4">
      <Label class="font-semibold">Technologies</Label>
      <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
        {technologies.map((label) => (
          <div key={label} class="flex items-center gap-2">
            <Checkbox id={`tech-${label}`} />
            <Label for={`tech-${label}`}>{label}</Label>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CheckboxColors() {
  return (
    <div class="flex items-center gap-3">
      <Checkbox
        default-checked
        class="data-checked:bg-destructive! data-checked:border-destructive focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40"
        aria-label="Color destructive"
      />
      <Checkbox
        default-checked
        class="data-checked:border-sky-600 data-checked:bg-sky-600 focus-visible:ring-sky-600/20 dark:data-checked:border-sky-400 dark:data-checked:bg-sky-400 dark:focus-visible:ring-sky-400/40"
        aria-label="Color info"
      />
      <Checkbox
        default-checked
        class="data-checked:border-green-600 data-checked:bg-green-600 focus-visible:ring-green-600/20 dark:data-checked:border-green-400 dark:data-checked:bg-green-400 dark:focus-visible:ring-green-400/40"
        aria-label="Color success"
      />
    </div>
  )
}

export function CheckboxIndeterminate() {
  const state = ref<"unchecked" | "indeterminate" | "checked">("indeterminate")

  const cycle = () => {
    state.value =
      state.value === "unchecked" ? "indeterminate" : state.value === "indeterminate" ? "checked" : "unchecked"
  }

  return (
    <div class="flex items-center gap-2">
      <div
        role="checkbox"
        aria-checked={state.value === "indeterminate" ? "mixed" : state.value === "checked"}
        tabIndex={0}
        onClick={cycle}
        onKeydown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault()
            cycle()
          }
        }}
        class={cn(
          "peer relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-input transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          (state.value === "checked" || state.value === "indeterminate") &&
            "border-primary bg-primary text-primary-foreground"
        )}
      >
        {state.value === "indeterminate" && <span class="block h-px w-2.5 rounded-full bg-current" />}
        {state.value === "checked" && (
          <svg viewBox="0 0 14 14" class="size-3.5" fill="none" stroke="currentColor" stroke-width={2}>
            <polyline points="2,7 5.5,10.5 12,3" />
          </svg>
        )}
      </div>
      <Label onClick={cycle}>Indeterminate checkbox</Label>
    </div>
  )
}

export function CheckboxDashed() {
  return (
    <div class="flex items-center gap-2">
      <Checkbox id="dashed" class="border-primary border-dashed" />
      <Label for="dashed">Accept terms and conditions</Label>
    </div>
  )
}

export function CheckboxTodo() {
  const checked = ref(true)
  return (
    <div class="flex items-center gap-2">
      <Checkbox id="todo" checked={checked.value} onCheckedChange={(c) => (checked.value = c)} />
      <Label for="todo" class={cn(checked.value && "line-through text-muted-foreground")}>
        Simple todo list item
      </Label>
    </div>
  )
}

export function CheckboxBadge() {
  const snacks = ["Burger", "Pizza", "Drinks"]
  const selected = ref(["Burger", "Pizza"])

  return (
    <div class="flex items-center gap-2">
      {snacks.map((label) => (
        <Badge key={label} variant="secondary" class="relative gap-2 rounded-sm px-3 py-1.5">
          <Checkbox
            id={`snack-${label}`}
            checked={selected.value.includes(label)}
            onCheckedChange={(checked) => {
              selected.value = checked ? [...selected.value, label] : selected.value.filter((item) => item !== label)
            }}
            class="data-unchecked:hidden"
          />
          <label for={`snack-${label}`} class="cursor-pointer select-none after:absolute after:inset-0">
            {label}
          </label>
        </Badge>
      ))}
    </div>
  )
}

export function CheckboxVerticalGroup() {
  const fruits = [
    { label: "Apple", icon: AppleIcon },
    { label: "Cherry", icon: CherryIcon },
    { label: "Grape", icon: GrapeIcon },
  ]
  return (
    <div class="space-y-4">
      <Label class="font-semibold">Favorite Fruits</Label>
      <div class="flex flex-col gap-4">
        {fruits.map(({ label, icon: Icon }) => (
          <div key={label} class="flex items-center gap-2">
            <Checkbox id={`fruit-${label}`} />
            <Label for={`fruit-${label}`} class="flex items-center gap-1.5">
              <Icon class="size-4" aria-hidden="true" />
              {label}
            </Label>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CheckboxCustomIcons() {
  const heart = ref(true)
  const star = ref(true)
  const circle = ref(true)

  return (
    <div class="flex items-center gap-3">
      <button
        role="checkbox"
        aria-checked={heart.value}
        onClick={() => (heart.value = !heart.value)}
        class="focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-3"
        aria-label="Heart"
      >
        <HeartIcon class={cn("size-6 stroke-1", heart.value && "fill-destructive stroke-destructive")} />
      </button>
      <button
        role="checkbox"
        aria-checked={star.value}
        onClick={() => (star.value = !star.value)}
        class="focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-3"
        aria-label="Star"
      >
        <StarIcon
          class={cn(
            "size-6 stroke-1",
            star.value && "fill-amber-500 stroke-amber-500 dark:fill-amber-400 dark:stroke-amber-400"
          )}
        />
      </button>
      <button
        role="checkbox"
        aria-checked={circle.value}
        onClick={() => (circle.value = !circle.value)}
        class="focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-3"
        aria-label="Circle"
      >
        <CircleIcon
          class={cn(
            "size-6 stroke-1",
            circle.value && "fill-green-600 stroke-green-600 dark:fill-green-400 dark:stroke-green-400"
          )}
        />
      </button>
    </div>
  )
}

export function CheckboxFilledIcons() {
  const items = [
    { color: "bg-destructive", ringColor: "focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40" },
    {
      color: "bg-sky-600 dark:bg-sky-400",
      ringColor: "focus-visible:ring-sky-600/20 dark:focus-visible:ring-sky-400/40",
    },
    {
      color: "bg-green-600 dark:bg-green-400",
      ringColor: "focus-visible:ring-green-600/20 dark:focus-visible:ring-green-400/40",
    },
  ]
  const checked = ref([true, true, true])

  return (
    <div class="flex items-center gap-2">
      {items.map((item, i) => (
        <button
          key={i}
          role="checkbox"
          aria-checked={checked.value[i]}
          onClick={() => {
            checked.value = checked.value.map((v, idx) => (idx === i ? !v : v))
          }}
          class={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full shadow-xs outline-none focus-visible:ring-3",
            item.color,
            item.ringColor,
            !checked.value[i] && "opacity-40"
          )}
          aria-label={`Color ${i + 1}`}
        >
          {checked.value[i] && <CircleCheckIcon class="size-5 fill-white stroke-current" />}
        </button>
      ))}
    </div>
  )
}

export function CheckboxCard() {
  const autoStart = ref(true)
  const autoUpdate = ref(false)

  return (
    <div class="space-y-2">
      <label
        class={cn(
          "hover:bg-accent/50 flex cursor-pointer items-start gap-2 rounded-lg border p-3 transition-colors",
          autoStart.value && "border-blue-600 bg-blue-50 dark:border-blue-900 dark:bg-blue-950"
        )}
      >
        <Checkbox
          checked={autoStart.value}
          onCheckedChange={(c) => (autoStart.value = c)}
          class="data-checked:border-blue-600 data-checked:bg-blue-600 dark:data-checked:border-blue-700 dark:data-checked:bg-blue-700"
        />
        <div class="grid gap-1.5">
          <p class="text-sm font-medium leading-none">Auto Start</p>
          <p class="text-muted-foreground text-sm">Starting with your OS.</p>
        </div>
      </label>
      <label
        class={cn(
          "hover:bg-accent/50 flex cursor-pointer items-start gap-2 rounded-lg border p-3 transition-colors",
          autoUpdate.value && "border-blue-600 bg-blue-50 dark:border-blue-900 dark:bg-blue-950"
        )}
      >
        <Checkbox
          checked={autoUpdate.value}
          onCheckedChange={(c) => (autoUpdate.value = c)}
          class="data-checked:border-blue-600 data-checked:bg-blue-600 dark:data-checked:border-blue-700 dark:data-checked:bg-blue-700"
        />
        <div class="grid gap-1.5">
          <p class="text-sm font-medium leading-none">Auto update</p>
          <p class="text-muted-foreground text-sm">Download and install new version</p>
        </div>
      </label>
    </div>
  )
}

export function CheckboxListGroup() {
  const skills = [
    { label: "Web Development", icon: CodeIcon },
    { label: "Data Analysis", icon: ChartPieIcon },
    { label: "Graphic Design", icon: PaletteIcon },
  ]
  return (
    <ul class="flex w-full flex-col divide-y rounded-md border">
      {skills.map(({ label, icon: Icon }) => (
        <li key={label}>
          <Label for={`skill-${label}`} class="flex cursor-pointer items-center justify-between gap-2 px-5 py-3">
            <span class="flex items-center gap-2">
              <Icon class="size-4" />
              {label}
            </span>
            <Checkbox id={`skill-${label}`} />
          </Label>
        </li>
      ))}
    </ul>
  )
}

export function CheckboxTree() {
  const items = ["Child 1", "Child 2", "Child 3"]
  const selected = ref(["Child 1", "Child 2"])

  const parentState = () => {
    if (selected.value.length === 0) return false
    if (selected.value.length === items.length) return true
    return "mixed"
  }

  const toggleParent = () => {
    selected.value = parentState() === true ? [] : [...items]
  }

  const toggleChild = (item: string) => {
    selected.value = selected.value.includes(item)
      ? selected.value.filter((i) => i !== item)
      : [...selected.value, item]
  }

  return (
    <div class="space-y-2">
      <div class="flex items-center gap-2">
        <div
          role="checkbox"
          aria-checked={parentState() === "mixed" ? "mixed" : parentState()}
          tabIndex={0}
          onClick={toggleParent}
          onKeydown={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault()
              toggleParent()
            }
          }}
          class={cn(
            "relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-input transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
            (parentState() === true || parentState() === "mixed") && "border-primary bg-primary text-primary-foreground"
          )}
        >
          {parentState() === "mixed" && <span class="block h-px w-2.5 rounded-full bg-current" />}
          {parentState() === true && (
            <svg viewBox="0 0 14 14" class="size-3.5" fill="none" stroke="currentColor" stroke-width={2}>
              <polyline points="2,7 5.5,10.5 12,3" />
            </svg>
          )}
        </div>
        <Label onClick={toggleParent} class="cursor-pointer">
          Select all
        </Label>
      </div>
      <div class="ml-6 space-y-2">
        {items.map((item) => (
          <div key={item} class="flex items-center gap-2">
            <Checkbox
              id={`tree-${item}`}
              checked={selected.value.includes(item)}
              onCheckedChange={() => toggleChild(item)}
            />
            <Label for={`tree-${item}`}>{item}</Label>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CheckboxForm() {
  const checked = ref(true)
  return (
    <div class="flex items-start gap-2">
      <Checkbox id="form-cb" checked={checked.value} onCheckedChange={(c) => (checked.value = c)} class="mt-0.5" />
      <div class="grid gap-2">
        <Label for="form-cb" class="leading-4">
          Accept terms and conditions
        </Label>
        <p class="text-muted-foreground text-xs">By clicking this checkbox, you agree to the terms and conditions.</p>
        <div class="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => (checked.value = false)}>
            Reset
          </Button>
          <Button size="sm">Submit</Button>
        </div>
      </div>
    </div>
  )
}

export function CheckboxAnimated() {
  return (
    <div class="flex items-center gap-2">
      <Checkbox id="animated" default-checked class="transition-all duration-200" />
      <Label for="animated">Animated checkbox</Label>
    </div>
  )
}

export function CheckboxAnimatedTodo() {
  const checked = ref(true)
  return (
    <div class="flex items-center gap-2">
      <Checkbox
        id="animated-todo"
        checked={checked.value}
        onCheckedChange={(c) => (checked.value = c)}
        class="rounded-full data-checked:border-blue-500 data-checked:bg-blue-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
      />
      <Label
        for="animated-todo"
        class={cn("relative transition-all duration-500", checked.value && "text-muted-foreground line-through")}
      >
        Animated todo list item
      </Label>
    </div>
  )
}

export function CheckboxConfetti() {
  const showConfetti = ref(false)

  const handleChange = (checked: boolean) => {
    if (checked) {
      showConfetti.value = true
      setTimeout(() => (showConfetti.value = false), 800)
    }
  }

  const colors = ["#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF"]

  return (
    <div class="relative flex items-center gap-2">
      <Checkbox id="confetti" onCheckedChange={handleChange} />
      <Label for="confetti">Check to see magic</Label>
      {showConfetti.value && (
        <div class="pointer-events-none absolute inset-0">
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2
            const distance = 30 + (i % 3) * 10
            const color = colors[i % colors.length]
            return (
              <span
                key={i}
                class="absolute size-1.5 rounded-full"
                style={{
                  backgroundColor: color,
                  left: "50%",
                  top: "50%",
                  transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`,
                  animation: "confetti-pop 0.6s ease-out forwards",
                  animationDelay: `${i * 40}ms`,
                  opacity: 0,
                }}
              />
            )
          })}
        </div>
      )}
      <style>{`
        @keyframes confetti-pop {
          0% { transform: translate(0, 0) scale(0); opacity: 0; }
          50% { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  )
}
