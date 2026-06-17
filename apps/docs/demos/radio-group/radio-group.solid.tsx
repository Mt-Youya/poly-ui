// @ts-nocheck — 此文件仅供文档代码展示（?raw 读取），不在 Next.js React 环境下运行
import { createUniqueId, For } from "solid-js"
import { RadioGroup, RadioGroupItem } from "@polyui/solid/radio-group"
import { Label } from "@polyui/solid/label"
import { Badge } from "@polyui/solid/badge"
import { UserIcon, CrownIcon } from "lucide-solid"

export function RadioGroupUsage() {
  const frameworks = ["React", "Vue", "Svelte", "Solid"]
  return (
    <RadioGroup defaultValue="react">
      <For each={frameworks}>
        {(fw) => (
          <div class="flex items-center gap-2">
            <RadioGroupItem value={fw.toLowerCase()} id={`usage-${fw}`} />
            <Label for={`usage-${fw}`}>{fw}</Label>
          </div>
        )}
      </For>
    </RadioGroup>
  )
}

export function RadioGroupDisabled() {
  return (
    <div class="flex flex-col gap-6">
      <div>
        <p class="text-muted-foreground mb-2 text-xs">Entire group disabled</p>
        <RadioGroup disabled defaultValue="react">
          <div class="flex items-center gap-2">
            <RadioGroupItem value="react" id="dis-r1" />
            <Label for="dis-r1">React</Label>
          </div>
          <div class="flex items-center gap-2">
            <RadioGroupItem value="vue" id="dis-r2" />
            <Label for="dis-r2">Vue</Label>
          </div>
        </RadioGroup>
      </div>
      <div>
        <p class="text-muted-foreground mb-2 text-xs">Single item disabled</p>
        <RadioGroup defaultValue="react">
          <div class="flex items-center gap-2">
            <RadioGroupItem value="react" id="dis-r3" />
            <Label for="dis-r3">React</Label>
          </div>
          <div class="flex items-center gap-2">
            <RadioGroupItem value="vue" id="dis-r4" disabled />
            <Label for="dis-r4">Vue</Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  )
}

export function RadioGroupDefault() {
  return (
    <RadioGroup defaultValue="higher-secondary">
      <div class="flex items-center gap-2">
        <RadioGroupItem value="higher-secondary" id="higher-secondary" />
        <Label for="higher-secondary">Higher Secondary</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem value="graduation" id="graduation" />
        <Label for="graduation">Graduation</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem value="post-graduation" id="post-graduation" />
        <Label for="post-graduation">Post Graduation</Label>
      </div>
    </RadioGroup>
  )
}

export function RadioGroupHorizontal() {
  return (
    <RadioGroup defaultValue="beginner" class="flex items-center gap-4">
      <div class="flex items-center gap-2">
        <RadioGroupItem value="beginner" id="beginner" />
        <Label for="beginner">Beginner</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem value="intermediate" id="intermediate" />
        <Label for="intermediate">Intermediate</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem value="advanced" id="advanced" />
        <Label for="advanced">Advanced</Label>
      </div>
    </RadioGroup>
  )
}

export function RadioGroupColors() {
  return (
    <RadioGroup defaultValue="destructive" class="flex items-center gap-4">
      <div class="flex items-center gap-2">
        <RadioGroupItem
          value="destructive"
          id="color-destructive"
          class="border-destructive text-destructive focus-visible:ring-destructive/20 focus-visible:border-destructive dark:focus-visible:ring-destructive/40 data-checked:border-destructive data-checked:bg-destructive"
        />
        <Label for="color-destructive">Destructive</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem
          value="success"
          id="color-success"
          class="border-green-600 text-green-600 focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-green-400 dark:text-green-400 dark:focus-visible:border-green-400 dark:focus-visible:ring-green-400/40 data-checked:border-green-600 data-checked:bg-green-600 dark:data-checked:border-green-400 dark:data-checked:bg-green-400"
        />
        <Label for="color-success">Success</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem
          value="info"
          id="color-info"
          class="border-sky-600 text-sky-600 focus-visible:border-sky-600 focus-visible:ring-sky-600/20 dark:border-sky-400 dark:text-sky-400 dark:focus-visible:border-sky-400 dark:focus-visible:ring-sky-400/40 data-checked:border-sky-600 data-checked:bg-sky-600 dark:data-checked:border-sky-400 dark:data-checked:bg-sky-400"
        />
        <Label for="color-info">Info</Label>
      </div>
    </RadioGroup>
  )
}

export function RadioGroupSizes() {
  return (
    <RadioGroup defaultValue="default" class="flex items-center gap-4">
      <div class="flex items-center gap-2">
        <RadioGroupItem value="default" id="size-default" />
        <Label for="size-default">Default</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem value="medium" id="size-medium" class="size-5 [&_svg]:size-3" />
        <Label for="size-medium">Medium</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem value="large" id="size-large" class="size-6 [&_svg]:size-3.5" />
        <Label for="size-large">Large</Label>
      </div>
    </RadioGroup>
  )
}

export function RadioGroupDashed() {
  return (
    <RadioGroup defaultValue="standard">
      <div class="flex items-center gap-2">
        <RadioGroupItem
          value="standard"
          id="standard"
          class="border-primary focus-visible:border-primary border-dashed"
        />
        <Label for="standard">Standard Shipping</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem
          value="express"
          id="express"
          class="border-primary focus-visible:border-primary border-dashed"
        />
        <Label for="express">Express Delivery</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem
          value="overnight"
          id="overnight"
          class="border-primary focus-visible:border-primary border-dashed"
        />
        <Label for="overnight">Overnight Shipping</Label>
      </div>
    </RadioGroup>
  )
}

export function RadioGroupSolid() {
  const themes = ["light", "dark", "system"]
  return (
    <RadioGroup defaultValue="light">
      <For each={themes}>
        {(theme) => (
          <div class="flex items-center gap-2">
            <RadioGroupItem
              value={theme}
              id={`theme-${theme}`}
              class="text-primary-foreground data-checked:bg-primary! data-checked:border-primary"
            />
            <Label for={`theme-${theme}`}>
              {theme === "light" ? "Light Theme" : theme === "dark" ? "Dark Theme" : "System Default"}
            </Label>
          </div>
        )}
      </For>
    </RadioGroup>
  )
}

export function RadioGroupDescription() {
  const plans = [
    { value: "basic", label: "Basic Plan", desc: "Perfect for individuals and small projects." },
    { value: "pro", label: "Pro Plan", desc: "Advanced features for growing teams." },
    { value: "enterprise", label: "Enterprise Plan", desc: "Full-featured solution for large organizations." },
  ]
  return (
    <RadioGroup defaultValue="basic">
      <For each={plans}>
        {({ value, label, desc }) => (
          <div class="flex gap-2">
            <RadioGroupItem value={value} id={`plan-${value}`} />
            <div class="grid flex-1 space-y-2">
              <Label for={`plan-${value}`}>{label}</Label>
              <p class="text-muted-foreground text-xs">{desc}</p>
            </div>
          </div>
        )}
      </For>
    </RadioGroup>
  )
}

export function RadioGroupChip() {
  const id = createUniqueId()
  const items = [
    { value: "1", label: "Size: 6 (UK)" },
    { value: "2", label: "Size: 7 (UK)", disabled: true },
    { value: "3", label: "Size: 8 (UK)" },
    { value: "4", label: "Size: 9 (UK)" },
    { value: "5", label: "Size: 10 (UK)" },
  ]
  return (
    <fieldset class="w-full max-w-96 space-y-4">
      <legend class="text-foreground text-sm leading-none font-medium">Select Shoe Size</legend>
      <RadioGroup class="grid grid-cols-3 gap-2" defaultValue="1">
        <For each={items}>
          {(item) => (
            <label class="border-input has-data-checked:border-primary/80 has-focus-visible:border-ring has-focus-visible:ring-ring/50 relative flex flex-col items-center gap-3 rounded-md border px-2 py-3 text-center shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:ring-[3px] has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50">
              <RadioGroupItem
                id={`${id}-${item.value}`}
                value={item.value}
                class="sr-only after:absolute after:inset-0"
                aria-label={`size-radio-${item.value}`}
                disabled={item.disabled}
              />
              <p class="text-foreground text-sm leading-none font-medium">{item.label}</p>
            </label>
          )}
        </For>
      </RadioGroup>
    </fieldset>
  )
}

export function RadioGroupListGroup() {
  const id = createUniqueId()
  const items = [
    { value: "1", label: "Pro", price: "$39/mo" },
    { value: "2", label: "Team", price: "$69/mo" },
    { value: "3", label: "Enterprise", price: "Custom" },
  ]
  return (
    <RadioGroup class="w-full max-w-96 gap-0 -space-y-px rounded-md shadow-xs" defaultValue="2">
      <For each={items}>
        {(item) => (
          <div class="border-input has-data-checked:border-primary/50 has-data-checked:bg-accent relative flex flex-col gap-4 border p-4 outline-none first:rounded-t-md last:rounded-b-md has-data-checked:z-10">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <RadioGroupItem
                  id={`${id}-${item.value}`}
                  value={item.value}
                  class="after:absolute after:inset-0"
                  aria-label={`plan-radio-${item.value}`}
                />
                <Label class="inline-flex items-center gap-1.5" for={`${id}-${item.value}`}>
                  {item.label}
                  {item.value === "2" && <Badge class="rounded-sm px-1.5 py-px text-xs">Best Seller</Badge>}
                </Label>
              </div>
              <div class="text-muted-foreground text-xs">{item.price}</div>
            </div>
          </div>
        )}
      </For>
    </RadioGroup>
  )
}

export function RadioGroupSplitListGroup() {
  const id = createUniqueId()
  const items = [
    { value: "1", label: "Pro", price: "$39/mo" },
    { value: "2", label: "Team", price: "$69/mo" },
    { value: "3", label: "Enterprise", price: "Custom" },
  ]
  return (
    <RadioGroup class="w-full max-w-96 gap-0 space-y-2 rounded-md *:rounded-full" defaultValue="2">
      <For each={items}>
        {(item) => (
          <div class="border-input has-data-checked:bg-primary has-data-checked:text-primary-foreground relative flex flex-col gap-4 border p-4 outline-none has-data-checked:z-10">
            <div class="group flex items-center justify-between">
              <div class="flex items-center gap-2">
                <RadioGroupItem
                  id={`${id}-${item.value}`}
                  value={item.value}
                  aria-label={`plan-radio-${item.value}`}
                  class="text-primary bg-accent data-checked:bg-primary-foreground! data-checked:border-primary-foreground after:absolute after:inset-0"
                />
                <Label class="inline-flex items-center gap-1.5" for={`${id}-${item.value}`}>
                  {item.label}
                  {item.value === "2" && (
                    <Badge
                      variant="outline"
                      class="rounded-sm border-green-500 bg-green-500/10 px-1.5 py-px text-xs text-green-500"
                    >
                      Best Seller
                    </Badge>
                  )}
                </Label>
              </div>
              <div class="group-has-checked:text-primary-foreground text-xs">{item.price}</div>
            </div>
          </div>
        )}
      </For>
    </RadioGroup>
  )
}

export function RadioGroupCardRadio() {
  const id = createUniqueId()
  const cards = [
    { value: "1", label: "Basic", price: "Free", desc: "Essential features for personal use." },
    { value: "2", label: "Premium", price: "$5.00", desc: "Advanced features for power users." },
  ]
  return (
    <RadioGroup class="w-full max-w-96 gap-2" defaultValue="1">
      <For each={cards}>
        {(item) => (
          <div class="border-input has-data-checked:border-primary/50 relative flex w-full items-center gap-2 rounded-md border p-4 shadow-xs outline-none">
            <RadioGroupItem
              value={item.value}
              id={`${id}-${item.value}`}
              aria-label={`plan-radio-${item.label.toLowerCase()}`}
              class="size-5 after:absolute after:inset-0 [&_svg]:size-3"
            />
            <div class="grid grow gap-2">
              <Label for={`${id}-${item.value}`} class="justify-between">
                {item.label}{" "}
                <span class="text-muted-foreground text-xs leading-[inherit] font-normal">{item.price}</span>
              </Label>
              <p class="text-muted-foreground text-xs">{item.desc}</p>
            </div>
          </div>
        )}
      </For>
    </RadioGroup>
  )
}

export function RadioGroupCardRadioWithBorder() {
  const id = createUniqueId()
  const cards = [
    { value: "1", label: "Basic", price: "Free", desc: "Essential features for personal use." },
    { value: "2", label: "Premium", price: "$5.00", desc: "Advanced features for power users." },
  ]
  return (
    <RadioGroup class="w-full max-w-96 gap-2" defaultValue="1">
      <For each={cards}>
        {(item) => (
          <div class="border-input has-data-checked:border-primary/50 has-focus-visible:border-ring has-focus-visible:ring-ring/50 relative w-full rounded-md border p-3 shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:ring-[3px]">
            <RadioGroupItem
              value={item.value}
              id={`${id}-${item.value}`}
              class="sr-only"
              aria-label={`plan-radio-${item.label.toLowerCase()}`}
            />
            <Label
              for={`${id}-${item.value}`}
              class="text-foreground flex flex-col items-start after:absolute after:inset-0"
            >
              <div class="flex w-full items-center justify-between">
                <span>{item.label}</span>
                <span class="text-muted-foreground text-xs leading-[inherit] font-normal">{item.price}</span>
              </div>
              <p class="text-muted-foreground text-xs">{item.desc}</p>
            </Label>
          </div>
        )}
      </For>
    </RadioGroup>
  )
}

export function RadioGroupCardVertical() {
  const id = createUniqueId()
  const plans = [
    { value: "1", label: "Basic", desc: "Essential features for personal use.", Icon: UserIcon },
    { value: "2", label: "Premium", desc: "Advanced features for power users.", Icon: CrownIcon },
  ]
  return (
    <RadioGroup class="w-full max-w-96 justify-items-center sm:grid-cols-2" defaultValue="1">
      <For each={plans}>
        {({ value, label, desc, Icon }) => (
          <div class="border-input has-data-checked:border-primary/50 relative flex w-full max-w-50 flex-col items-center gap-3 rounded-md border p-4 shadow-xs outline-none">
            <RadioGroupItem
              value={value}
              id={`${id}-${value}`}
              class="order-1 size-5 after:absolute after:inset-0 [&_svg]:size-3"
              aria-label={`plan-radio-${label.toLowerCase()}`}
            />
            <div class="grid grow justify-items-center gap-2">
              <Icon />
              <Label for={`${id}-${value}`} class="justify-center">
                {label}
              </Label>
              <p class="text-muted-foreground text-center text-xs">{desc}</p>
            </div>
          </div>
        )}
      </For>
    </RadioGroup>
  )
}
