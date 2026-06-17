// @ts-nocheck — 此文件仅供文档代码展示（?raw 读取），不在 Next.js React 环境下运行
import { createSignal } from "solid-js"
import { Checkbox } from "@polyui/solid/checkbox"
import { Label } from "@polyui/solid/label"
import { Badge } from "@polyui/solid/badge"
import { Button } from "@polyui/solid/button"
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
} from "lucide-solid"
import { cn } from "@polyui/core/lib/utils"

export function CheckboxBasic() {
  return (
    <div class="flex items-center gap-2">
      <Checkbox id="basic" />
      <Label for="basic">Accept terms and conditions</Label>
    </div>
  )
}

export function CheckboxIndeterminate() {
  const [state, setState] = createSignal<"unchecked" | "indeterminate" | "checked">("indeterminate")

  return (
    <div class="flex items-center gap-2">
      <div
        role="checkbox"
        aria-checked={state() === "indeterminate" ? "mixed" : state() === "checked"}
        tabIndex={0}
        onClick={() =>
          setState((s) => (s === "unchecked" ? "indeterminate" : s === "indeterminate" ? "checked" : "unchecked"))
        }
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault()
            setState((s) => (s === "unchecked" ? "indeterminate" : s === "indeterminate" ? "checked" : "unchecked"))
          }
        }}
        class={cn(
          "peer relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-input transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          (state() === "checked" || state() === "indeterminate") && "border-primary bg-primary text-primary-foreground"
        )}
      >
        {state() === "indeterminate" && <span class="block h-px w-2.5 rounded-full bg-current" />}
        {state() === "checked" && (
          <svg viewBox="0 0 14 14" class="size-3.5" fill="none" stroke="currentColor" stroke-width={2}>
            <polyline points="2,7 5.5,10.5 12,3" />
          </svg>
        )}
      </div>
      <Label
        for="indeterminate"
        onClick={() =>
          setState((s) => (s === "unchecked" ? "indeterminate" : s === "indeterminate" ? "checked" : "unchecked"))
        }
      >
        Indeterminate checkbox
      </Label>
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
  const [checked, setChecked] = createSignal(true)
  return (
    <div class="flex items-center gap-2">
      <Checkbox id="todo" checked={checked()} onCheckedChange={(c) => setChecked(c)} />
      <Label for="todo" class={cn(checked() && "line-through text-muted-foreground")}>
        Simple todo list item
      </Label>
    </div>
  )
}

export function CheckboxSizes() {
  return (
    <div class="flex items-center gap-3">
      <Checkbox defaultChecked aria-label="Size default" />
      <Checkbox class="size-5" defaultChecked aria-label="Size medium" />
      <Checkbox class="size-6" defaultChecked aria-label="Size large" />
    </div>
  )
}

export function CheckboxDescription() {
  return (
    <div class="flex items-start gap-2">
      <Checkbox id="desc" defaultChecked class="mt-0.5" />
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
          <div class="flex items-center gap-2">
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
        defaultChecked
        class="data-checked:bg-destructive! data-checked:border-destructive focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40"
        aria-label="Color destructive"
      />
      <Checkbox
        defaultChecked
        class="data-checked:border-sky-600 data-checked:bg-sky-600 focus-visible:ring-sky-600/20 dark:data-checked:border-sky-400 dark:data-checked:bg-sky-400 dark:focus-visible:ring-sky-400/40"
        aria-label="Color info"
      />
      <Checkbox
        defaultChecked
        class="data-checked:border-green-600 data-checked:bg-green-600 focus-visible:ring-green-600/20 dark:data-checked:border-green-400 dark:data-checked:bg-green-400 dark:focus-visible:ring-green-400/40"
        aria-label="Color success"
      />
    </div>
  )
}

export function CheckboxAnimatedTodo() {
  const [checked, setChecked] = createSignal(true)
  return (
    <div class="flex items-center gap-2">
      <Checkbox
        id="animated-todo"
        checked={checked()}
        onCheckedChange={(c) => setChecked(c)}
        class="rounded-full data-checked:border-blue-500 data-checked:bg-blue-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
      />
      <Label
        for="animated-todo"
        class={cn("relative transition-all duration-500", checked() && "text-muted-foreground line-through")}
      >
        Animated todo list item
      </Label>
    </div>
  )
}

export function CheckboxBadge() {
  const snacks = ["Burger", "Pizza", "Drinks"]
  const [selected, setSelected] = createSignal(["Burger", "Pizza"])

  return (
    <div class="flex items-center gap-2">
      {snacks.map((label) => (
        <Badge variant="secondary" class="relative gap-2 rounded-sm px-3 py-1.5">
          <Checkbox
            id={`snack-${label}`}
            checked={selected().includes(label)}
            onCheckedChange={(checked) =>
              setSelected(checked ? [...selected(), label] : selected().filter((item) => item !== label))
            }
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
          <div class="flex items-center gap-2">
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
  const [heart, setHeart] = createSignal(true)
  const [star, setStar] = createSignal(true)
  const [circle, setCircle] = createSignal(true)

  return (
    <div class="flex items-center gap-3">
      <button
        role="checkbox"
        aria-checked={heart()}
        onClick={() => setHeart((v) => !v)}
        class="focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-3"
        aria-label="Heart"
      >
        <HeartIcon class={cn("size-6 stroke-1", heart() && "fill-destructive stroke-destructive")} />
      </button>
      <button
        role="checkbox"
        aria-checked={star()}
        onClick={() => setStar((v) => !v)}
        class="focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-3"
        aria-label="Star"
      >
        <StarIcon
          class={cn(
            "size-6 stroke-1",
            star() && "fill-amber-500 stroke-amber-500 dark:fill-amber-400 dark:stroke-amber-400"
          )}
        />
      </button>
      <button
        role="checkbox"
        aria-checked={circle()}
        onClick={() => setCircle((v) => !v)}
        class="focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-3"
        aria-label="Circle"
      >
        <CircleIcon
          class={cn(
            "size-6 stroke-1",
            circle() && "fill-green-600 stroke-green-600 dark:fill-green-400 dark:stroke-green-400"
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
  const [checked, setChecked] = createSignal([true, true, true])

  return (
    <div class="flex items-center gap-2">
      {items.map((item, i) => (
        <button
          role="checkbox"
          aria-checked={checked()[i]}
          onClick={() => setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
          class={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full shadow-xs outline-none focus-visible:ring-3",
            item.color,
            item.ringColor,
            !checked()[i] && "opacity-40"
          )}
          aria-label={`Color ${i + 1}`}
        >
          {checked()[i] && <CircleCheckIcon class="size-5 fill-white stroke-current" />}
        </button>
      ))}
    </div>
  )
}

export function CheckboxCard() {
  const [autoStart, setAutoStart] = createSignal(true)
  const [autoUpdate, setAutoUpdate] = createSignal(false)

  return (
    <div class="space-y-2">
      <label
        class={cn(
          "hover:bg-accent/50 flex cursor-pointer items-start gap-2 rounded-lg border p-3 transition-colors",
          autoStart() && "border-blue-600 bg-blue-50 dark:border-blue-900 dark:bg-blue-950"
        )}
      >
        <Checkbox
          checked={autoStart()}
          onCheckedChange={(c) => setAutoStart(c)}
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
          autoUpdate() && "border-blue-600 bg-blue-50 dark:border-blue-900 dark:bg-blue-950"
        )}
      >
        <Checkbox
          checked={autoUpdate()}
          onCheckedChange={(c) => setAutoUpdate(c)}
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
        <li>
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
  const [selected, setSelected] = createSignal(["Child 1", "Child 2"])

  const parentState = () => {
    if (selected().length === 0) return false
    if (selected().length === items.length) return true
    return "mixed"
  }

  const toggleParent = () => {
    setSelected(parentState() === true ? [] : [...items])
  }

  const toggleChild = (item: string) => {
    setSelected((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]))
  }

  return (
    <div class="space-y-2">
      <div class="flex items-center gap-2">
        <div
          role="checkbox"
          aria-checked={parentState() === "mixed" ? "mixed" : parentState()}
          tabIndex={0}
          onClick={toggleParent}
          onKeyDown={(e) => {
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
          <div class="flex items-center gap-2">
            <Checkbox
              id={`tree-${item}`}
              checked={selected().includes(item)}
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
  const [checked, setChecked] = createSignal(true)
  return (
    <div class="flex items-start gap-2">
      <Checkbox id="form-cb" checked={checked()} onCheckedChange={(c) => setChecked(c)} class="mt-0.5" />
      <div class="grid gap-2">
        <Label for="form-cb" class="leading-4">
          Accept terms and conditions
        </Label>
        <p class="text-muted-foreground text-xs">By clicking this checkbox, you agree to the terms and conditions.</p>
        <div class="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => setChecked(false)}>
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
      <Checkbox id="animated" defaultChecked class="transition-all duration-200" />
      <Label for="animated">Animated checkbox</Label>
    </div>
  )
}

export function CheckboxConfetti() {
  const [showConfetti, setShowConfetti] = createSignal(false)

  const handleChange = (checked: boolean) => {
    if (checked) {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 800)
    }
  }

  const colors = ["#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF"]

  return (
    <div class="relative flex items-center gap-2">
      <Checkbox id="confetti" onCheckedChange={handleChange} />
      <Label for="confetti">Check to see magic</Label>
      {showConfetti() && (
        <div class="pointer-events-none absolute inset-0">
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2
            const distance = 30 + (i % 3) * 10
            const color = colors[i % colors.length]
            return (
              <span
                class="absolute size-1.5 rounded-full"
                style={{
                  "background-color": color,
                  left: "50%",
                  top: "50%",
                  transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`,
                  animation: "confetti-pop 0.6s ease-out forwards",
                  "animation-delay": `${i * 40}ms`,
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
