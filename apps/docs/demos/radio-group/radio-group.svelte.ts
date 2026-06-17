export const RadioGroupDefault = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"
</script>

<RadioGroup defaultValue="comfortable">
  <div class="flex items-center space-x-2">
    <RadioGroupItem value="default" id="r1" />
    <Label for="r1">Default</Label>
  </div>
  <div class="flex items-center space-x-2">
    <RadioGroupItem value="comfortable" id="r2" />
    <Label for="r2">Comfortable</Label>
  </div>
  <div class="flex items-center space-x-2">
    <RadioGroupItem value="compact" id="r3" />
    <Label for="r3">Compact</Label>
  </div>
</RadioGroup>`

export const RadioGroupHorizontal = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"
</script>

<RadioGroup defaultValue="option-one" class="flex gap-4">
  <div class="flex items-center space-x-2">
    <RadioGroupItem value="option-one" id="h1" />
    <Label for="h1">Option One</Label>
  </div>
  <div class="flex items-center space-x-2">
    <RadioGroupItem value="option-two" id="h2" />
    <Label for="h2">Option Two</Label>
  </div>
</RadioGroup>`

export const RadioGroupUsage = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"

  const frameworks = ["React", "Vue", "Svelte", "Solid"]
</script>

<RadioGroup defaultValue="react">
  {#each frameworks as fw}
    <div class="flex items-center gap-2">
      <RadioGroupItem value={fw.toLowerCase()} id={\`usage-\${fw}\`} />
      <Label for={\`usage-\${fw}\`}>{fw}</Label>
    </div>
  {/each}
</RadioGroup>`

export const RadioGroupDisabled = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"
</script>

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
</div>`

export const RadioGroupColors = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"
</script>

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
</RadioGroup>`

export const RadioGroupSizes = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"
</script>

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
</RadioGroup>`

export const RadioGroupDashed = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"
</script>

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
</RadioGroup>`

export const RadioGroupSolid = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"

  const themes = [
    { value: "light", label: "Light Theme" },
    { value: "dark", label: "Dark Theme" },
    { value: "system", label: "System Default" },
  ]
</script>

<RadioGroup defaultValue="light">
  {#each themes as theme}
    <div class="flex items-center gap-2">
      <RadioGroupItem
        value={theme.value}
        id={\`theme-\${theme.value}\`}
        class="text-primary-foreground data-checked:bg-primary! data-checked:border-primary"
      />
      <Label for={\`theme-\${theme.value}\`}>{theme.label}</Label>
    </div>
  {/each}
</RadioGroup>`

export const RadioGroupDescription = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"

  const plans = [
    { value: "basic", label: "Basic Plan", desc: "Perfect for individuals and small projects." },
    { value: "pro", label: "Pro Plan", desc: "Advanced features for growing teams." },
    { value: "enterprise", label: "Enterprise Plan", desc: "Full-featured solution for large organizations." },
  ]
</script>

<RadioGroup defaultValue="basic">
  {#each plans as plan}
    <div class="flex gap-2">
      <RadioGroupItem value={plan.value} id={\`plan-\${plan.value}\`} />
      <div class="grid flex-1 space-y-2">
        <Label for={\`plan-\${plan.value}\`}>{plan.label}</Label>
        <p class="text-muted-foreground text-xs">{plan.desc}</p>
      </div>
    </div>
  {/each}
</RadioGroup>`

export const RadioGroupChip = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
</script>

<fieldset class="w-full max-w-96 space-y-4">
  <legend class="text-foreground text-sm leading-none font-medium">Select Shoe Size</legend>
  <RadioGroup class="grid grid-cols-3 gap-2" defaultValue="1">
    <label class="border-input has-data-checked:border-primary/80 has-focus-visible:border-ring has-focus-visible:ring-ring/50 relative flex flex-col items-center gap-3 rounded-md border px-2 py-3 text-center shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:ring-[3px]">
      <RadioGroupItem value="1" class="sr-only after:absolute after:inset-0" aria-label="size-radio-1" />
      <p class="text-foreground text-sm leading-none font-medium">Size: 6 (UK)</p>
    </label>
    <label class="border-input has-data-checked:border-primary/80 has-focus-visible:border-ring has-focus-visible:ring-ring/50 relative flex flex-col items-center gap-3 rounded-md border px-2 py-3 text-center shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:ring-[3px] has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50">
      <RadioGroupItem value="2" class="sr-only after:absolute after:inset-0" aria-label="size-radio-2" disabled />
      <p class="text-foreground text-sm leading-none font-medium">Size: 7 (UK)</p>
    </label>
    <label class="border-input has-data-checked:border-primary/80 has-focus-visible:border-ring has-focus-visible:ring-ring/50 relative flex flex-col items-center gap-3 rounded-md border px-2 py-3 text-center shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:ring-[3px]">
      <RadioGroupItem value="3" class="sr-only after:absolute after:inset-0" aria-label="size-radio-3" />
      <p class="text-foreground text-sm leading-none font-medium">Size: 8 (UK)</p>
    </label>
    <label class="border-input has-data-checked:border-primary/80 has-focus-visible:border-ring has-focus-visible:ring-ring/50 relative flex flex-col items-center gap-3 rounded-md border px-2 py-3 text-center shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:ring-[3px]">
      <RadioGroupItem value="4" class="sr-only after:absolute after:inset-0" aria-label="size-radio-4" />
      <p class="text-foreground text-sm leading-none font-medium">Size: 9 (UK)</p>
    </label>
    <label class="border-input has-data-checked:border-primary/80 has-focus-visible:border-ring has-focus-visible:ring-ring/50 relative flex flex-col items-center gap-3 rounded-md border px-2 py-3 text-center shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:ring-[3px]">
      <RadioGroupItem value="5" class="sr-only after:absolute after:inset-0" aria-label="size-radio-5" />
      <p class="text-foreground text-sm leading-none font-medium">Size: 10 (UK)</p>
    </label>
  </RadioGroup>
</fieldset>`

export const RadioGroupListGroup = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"
  import { Badge } from "@polyui/svelte/badge"

  const items = [
    { value: "1", label: "Pro", price: "$39/mo" },
    { value: "2", label: "Team", price: "$69/mo" },
    { value: "3", label: "Enterprise", price: "Custom" },
  ]
</script>

<RadioGroup class="w-full max-w-96 gap-0 -space-y-px rounded-md shadow-xs" defaultValue="2">
  {#each items as item}
    <div class="border-input has-data-checked:border-primary/50 has-data-checked:bg-accent relative flex flex-col gap-4 border p-4 outline-none first:rounded-t-md last:rounded-b-md has-data-checked:z-10">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <RadioGroupItem
            id={\`list-\${item.value}\`}
            value={item.value}
            class="after:absolute after:inset-0"
            aria-label={\`plan-radio-\${item.value}\`}
          />
          <Label class="inline-flex items-center gap-1.5" for={\`list-\${item.value}\`}>
            {item.label}
            {#if item.value === "2"}
              <Badge class="rounded-sm px-1.5 py-px text-xs">Best Seller</Badge>
            {/if}
          </Label>
        </div>
        <div class="text-muted-foreground text-xs">{item.price}</div>
      </div>
    </div>
  {/each}
</RadioGroup>`

export const RadioGroupSplitListGroup = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"
  import { Badge } from "@polyui/svelte/badge"

  const items = [
    { value: "1", label: "Pro", price: "$39/mo" },
    { value: "2", label: "Team", price: "$69/mo" },
    { value: "3", label: "Enterprise", price: "Custom" },
  ]
</script>

<RadioGroup class="w-full max-w-96 gap-0 space-y-2 rounded-md *:rounded-full" defaultValue="2">
  {#each items as item}
    <div class="border-input has-data-checked:bg-primary has-data-checked:text-primary-foreground relative flex flex-col gap-4 border p-4 outline-none has-data-checked:z-10">
      <div class="group flex items-center justify-between">
        <div class="flex items-center gap-2">
          <RadioGroupItem
            id={\`split-\${item.value}\`}
            value={item.value}
            aria-label={\`plan-radio-\${item.value}\`}
            class="text-primary bg-accent data-checked:bg-primary-foreground! data-checked:border-primary-foreground after:absolute after:inset-0"
          />
          <Label class="inline-flex items-center gap-1.5" for={\`split-\${item.value}\`}>
            {item.label}
            {#if item.value === "2"}
              <Badge
                variant="outline"
                class="rounded-sm border-green-500 bg-green-500/10 px-1.5 py-px text-xs text-green-500"
              >
                Best Seller
              </Badge>
            {/if}
          </Label>
        </div>
        <div class="group-has-checked:text-primary-foreground text-xs">{item.price}</div>
      </div>
    </div>
  {/each}
</RadioGroup>`

export const RadioGroupCardRadio = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"

  const cards = [
    { value: "1", label: "Basic", price: "Free", desc: "Essential features for personal use." },
    { value: "2", label: "Premium", price: "$5.00", desc: "Advanced features for power users." },
  ]
</script>

<RadioGroup class="w-full max-w-96 gap-2" defaultValue="1">
  {#each cards as item}
    <div class="border-input has-data-checked:border-primary/50 relative flex w-full items-center gap-2 rounded-md border p-4 shadow-xs outline-none">
      <RadioGroupItem
        value={item.value}
        id={\`card-radio-\${item.value}\`}
        aria-label={\`plan-radio-\${item.label.toLowerCase()}\`}
        class="size-5 after:absolute after:inset-0 [&_svg]:size-3"
      />
      <div class="grid grow gap-2">
        <Label for={\`card-radio-\${item.value}\`} class="justify-between">
          {item.label}
          <span class="text-muted-foreground text-xs leading-[inherit] font-normal">{item.price}</span>
        </Label>
        <p class="text-muted-foreground text-xs">{item.desc}</p>
      </div>
    </div>
  {/each}
</RadioGroup>`

export const RadioGroupCardRadioWithBorder = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"

  const cards = [
    { value: "1", label: "Basic", price: "Free", desc: "Essential features for personal use." },
    { value: "2", label: "Premium", price: "$5.00", desc: "Advanced features for power users." },
  ]
</script>

<RadioGroup class="w-full max-w-96 gap-2" defaultValue="1">
  {#each cards as item}
    <div class="border-input has-data-checked:border-primary/50 has-focus-visible:border-ring has-focus-visible:ring-ring/50 relative w-full rounded-md border p-3 shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:ring-[3px]">
      <RadioGroupItem
        value={item.value}
        id={\`card-border-\${item.value}\`}
        class="sr-only"
        aria-label={\`plan-radio-\${item.label.toLowerCase()}\`}
      />
      <Label
        for={\`card-border-\${item.value}\`}
        class="text-foreground flex flex-col items-start after:absolute after:inset-0"
      >
        <div class="flex w-full items-center justify-between">
          <span>{item.label}</span>
          <span class="text-muted-foreground text-xs leading-[inherit] font-normal">{item.price}</span>
        </div>
        <p class="text-muted-foreground text-xs">{item.desc}</p>
      </Label>
    </div>
  {/each}
</RadioGroup>`

export const RadioGroupCardVertical = `<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@polyui/svelte/radio-group"
  import { Label } from "@polyui/svelte/label"
  import { User, Crown } from "lucide-svelte"
</script>

<RadioGroup class="w-full max-w-96 justify-items-center sm:grid-cols-2" defaultValue="1">
  <div class="border-input has-data-checked:border-primary/50 relative flex w-full max-w-50 flex-col items-center gap-3 rounded-md border p-4 shadow-xs outline-none">
    <RadioGroupItem
      value="1"
      id="card-vert-1"
      class="order-1 size-5 after:absolute after:inset-0 [&_svg]:size-3"
      aria-label="plan-radio-basic"
    />
    <div class="grid grow justify-items-center gap-2">
      <User />
      <Label for="card-vert-1" class="justify-center">Basic</Label>
      <p class="text-muted-foreground text-center text-xs">Essential features for personal use.</p>
    </div>
  </div>
  <div class="border-input has-data-checked:border-primary/50 relative flex w-full max-w-50 flex-col items-center gap-3 rounded-md border p-4 shadow-xs outline-none">
    <RadioGroupItem
      value="2"
      id="card-vert-2"
      class="order-1 size-5 after:absolute after:inset-0 [&_svg]:size-3"
      aria-label="plan-radio-premium"
    />
    <div class="grid grow justify-items-center gap-2">
      <Crown />
      <Label for="card-vert-2" class="justify-center">Premium</Label>
      <p class="text-muted-foreground text-center text-xs">Advanced features for power users.</p>
    </div>
  </div>
</RadioGroup>`
