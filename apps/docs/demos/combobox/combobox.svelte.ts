export const ComboboxBasic = `<script lang="ts">
  import {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
  } from "@polyui/svelte/combobox"

  const frameworks = [
    { value: "next.js", label: "Next.js" },
    { value: "sveltekit", label: "SvelteKit" },
    { value: "nuxt.js", label: "Nuxt.js" },
    { value: "remix", label: "Remix" },
    { value: "astro", label: "Astro" },
  ]

  let value = $state<string | null>(null)
</script>

<Combobox {value} onValueChange={(v) => (value = v)}>
  <ComboboxInput placeholder="Select framework..." showTrigger class="w-64" />
  <ComboboxContent>
    <ComboboxList>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxGroup>
        {#each frameworks as fw}
          <ComboboxItem value={fw.value}>{fw.label}</ComboboxItem>
        {/each}
      </ComboboxGroup>
    </ComboboxList>
  </ComboboxContent>
</Combobox>`

export const ComboboxGrouped = `<script lang="ts">
  import {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
    ComboboxLabel,
  } from "@polyui/svelte/combobox"

  const groupedItems = [
    { group: "Fruits", items: [{ value: "Apples" }, { value: "Bananas" }, { value: "Cherries" }] },
    { group: "Vegetables", items: [{ value: "Carrots" }, { value: "Broccoli" }, { value: "Spinach" }] },
    { group: "Beverages", items: [{ value: "Tea" }, { value: "Coffee" }, { value: "Juice" }] },
  ]

  let value = $state<string | null>(null)
</script>

<Combobox {value} onValueChange={(v) => (value = v)}>
  <ComboboxInput placeholder="Select item..." showTrigger class="w-64" />
  <ComboboxContent>
    <ComboboxList>
      <ComboboxEmpty>No item found.</ComboboxEmpty>
      {#each groupedItems as g}
        <ComboboxGroup>
          <ComboboxLabel>{g.group}</ComboboxLabel>
          {#each g.items as item}
            <ComboboxItem value={item.value}>{item.value}</ComboboxItem>
          {/each}
        </ComboboxGroup>
      {/each}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`

export const ComboboxDisabledOptions = `<script lang="ts">
  import {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
    ComboboxLabel,
  } from "@polyui/svelte/combobox"

  const groupedWithDisabled = [
    { category: "Fruits", items: [{ value: "Apples" }, { value: "Bananas" }, { value: "Cherries" }] },
    { category: "Vegetables", items: [{ value: "Carrots" }, { value: "Broccoli", disabled: true }, { value: "Spinach" }] },
    { category: "Beverages", items: [{ value: "Tea" }, { value: "Coffee", disabled: true }, { value: "Juice" }] },
  ]

  let value = $state<string | null>(null)
</script>

<Combobox {value} onValueChange={(v) => (value = v)}>
  <ComboboxInput placeholder="Select item..." showTrigger class="w-64" />
  <ComboboxContent>
    <ComboboxList>
      <ComboboxEmpty>No item found.</ComboboxEmpty>
      {#each groupedWithDisabled as g}
        <ComboboxGroup>
          <ComboboxLabel>{g.category}</ComboboxLabel>
          {#each g.items as item}
            <ComboboxItem value={item.value} disabled={item.disabled}>{item.value}</ComboboxItem>
          {/each}
        </ComboboxGroup>
      {/each}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`

export const ComboboxWithIcons = `<script lang="ts">
  import {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
  } from "@polyui/svelte/combobox"
  import {
    MonitorIcon,
    HospitalIcon,
    DollarSignIcon,
    SchoolIcon,
    FilmIcon,
    FactoryIcon,
    ZapIcon,
    HotelIcon,
    ScaleIcon,
    TractorIcon,
  } from "lucide-svelte"

  const industries = [
    { value: "information technology", label: "Information Technology", icon: MonitorIcon },
    { value: "healthcare", label: "Healthcare", icon: HospitalIcon },
    { value: "finance", label: "Finance", icon: DollarSignIcon },
    { value: "education", label: "Education", icon: SchoolIcon },
    { value: "entertainment", label: "Entertainment", icon: FilmIcon },
    { value: "manufacturing", label: "Manufacturing", icon: FactoryIcon },
    { value: "energy", label: "Energy", icon: ZapIcon },
    { value: "hospitality", label: "Hospitality", icon: HotelIcon },
    { value: "legal", label: "Legal", icon: ScaleIcon },
    { value: "agriculture", label: "Agriculture", icon: TractorIcon },
  ]

  let value = $state<string | null>(null)
</script>

<Combobox {value} onValueChange={(v) => (value = v)}>
  <ComboboxInput placeholder="Select industry..." showTrigger class="w-64" />
  <ComboboxContent>
    <ComboboxList>
      <ComboboxEmpty>No industry found.</ComboboxEmpty>
      <ComboboxGroup>
        {#each industries as industry}
          <ComboboxItem value={industry.value}>
            <industry.icon class="size-4 text-muted-foreground" />
            {industry.label}
          </ComboboxItem>
        {/each}
      </ComboboxGroup>
    </ComboboxList>
  </ComboboxContent>
</Combobox>`

export const ComboboxCustomCheckIcon = `<script lang="ts">
  import {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
  } from "@polyui/svelte/combobox"

  const frameworks = [
    { value: "next.js", label: "Next.js" },
    { value: "sveltekit", label: "SvelteKit" },
    { value: "nuxt.js", label: "Nuxt.js" },
    { value: "remix", label: "Remix" },
    { value: "astro", label: "Astro" },
  ]

  let value = $state<string | null>(null)
</script>

<div class="space-y-2">
  <p class="text-sm text-muted-foreground">Custom check icon (blue circle)</p>
  <Combobox {value} onValueChange={(v) => (value = v)}>
    <ComboboxInput placeholder="Select framework..." showTrigger class="w-64" />
    <ComboboxContent>
      <ComboboxList>
        <ComboboxEmpty>No framework found.</ComboboxEmpty>
        <ComboboxGroup>
          {#each frameworks as fw}
            <ComboboxItem value={fw.value}>{fw.label}</ComboboxItem>
          {/each}
        </ComboboxGroup>
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</div>`

export const ComboboxWithAddButton = `<script lang="ts">
  import {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
    ComboboxSeparator,
  } from "@polyui/svelte/combobox"
  import { Button } from "@polyui/svelte/button"
  import { PlusIcon } from "lucide-svelte"

  const universities = [
    { value: "harvard", label: "Harvard University" },
    { value: "cambridge", label: "University of Cambridge" },
    { value: "stanford", label: "Stanford University" },
    { value: "texas", label: "University of Texas" },
  ]

  let value = $state<string | null>("harvard")
</script>

<Combobox {value} onValueChange={(v) => (value = v)}>
  <ComboboxInput placeholder="Find university..." showTrigger class="w-64" />
  <ComboboxContent>
    <ComboboxList>
      <ComboboxEmpty>No university found.</ComboboxEmpty>
      <ComboboxGroup>
        {#each universities as u}
          <ComboboxItem value={u.value}>{u.label}</ComboboxItem>
        {/each}
      </ComboboxGroup>
      <ComboboxSeparator />
      <div class="p-1">
        <Button variant="ghost" class="w-full justify-start font-normal text-sm">
          <PlusIcon class="opacity-60" />
          New university
        </Button>
      </div>
    </ComboboxList>
  </ComboboxContent>
</Combobox>`

export const ComboboxTimezone = `<script lang="ts">
  import {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
  } from "@polyui/svelte/combobox"

  const timezones = Intl.supportedValuesOf("timeZone")
    .map((tz) => {
      const formatter = new Intl.DateTimeFormat("en", { timeZone: tz, timeZoneName: "shortOffset" })
      const parts = formatter.formatToParts(new Date())
      const offset = parts.find((p) => p.type === "timeZoneName")?.value || ""
      const formattedOffset = offset === "GMT" ? "GMT+0" : offset
      return {
        value: tz,
        label: \`(\${formattedOffset}) \${tz.replace(/_/g, " ")}\`,
        numericOffset: parseInt(formattedOffset.replace("GMT", "").replace("+", "") || "0"),
      }
    })
    .sort((a, b) => a.numericOffset - b.numericOffset)

  let value = $state<string | null>("Indian/Cocos")
</script>

<Combobox {value} onValueChange={(v) => (value = v)}>
  <ComboboxInput placeholder="Select timezone..." showTrigger class="w-72" />
  <ComboboxContent>
    <ComboboxList>
      <ComboboxEmpty>No timezone found.</ComboboxEmpty>
      <ComboboxGroup>
        {#each timezones as tz}
          <ComboboxItem value={tz.value}>
            <span class="truncate">{tz.label}</span>
          </ComboboxItem>
        {/each}
      </ComboboxGroup>
    </ComboboxList>
  </ComboboxContent>
</Combobox>`

export const ComboboxUsers = `<script lang="ts">
  import {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
  } from "@polyui/svelte/combobox"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"

  const users = [
    { name: "Phillip George", email: "phillip12@gmail.com", avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" },
    { name: "Jaylon Donin", email: "jaylo-don@yahoo.com", avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png" },
    { name: "Tiana Curtis", email: "tiana_curtis@gmail.com", avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" },
    { name: "Zaire Vetrovs", email: "zaire.vetrovs@outlook.com", avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-4.png" },
    { name: "Kianna Philips", email: "kiannaphilips@gmail.com", avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" },
    { name: "John Doe", email: "john2doe@icloud.com", avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png" },
    { name: "Rock Lee", email: "rocklee@protonmail.com", avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-7.png" },
    { name: "Henry Potter", email: "henry3potter@gmail.com", avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-8.png" },
  ]

  let value = $state<string | null>(null)
</script>

<Combobox {value} onValueChange={(v) => (value = v)}>
  <ComboboxInput placeholder="Select user..." showTrigger class="w-72" />
  <ComboboxContent>
    <ComboboxList>
      <ComboboxEmpty>No users found.</ComboboxEmpty>
      <ComboboxGroup>
        {#each users as user}
          <ComboboxItem value={user.name}>
            <Avatar class="size-6">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name[0]}</AvatarFallback>
            </Avatar>
            <span class="flex flex-col">
              <span class="text-sm font-medium">{user.name}</span>
              <span class="text-xs text-muted-foreground">{user.email}</span>
            </span>
          </ComboboxItem>
        {/each}
      </ComboboxGroup>
    </ComboboxList>
  </ComboboxContent>
</Combobox>`

export const ComboboxCountryFlag = `<script lang="ts">
  import {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
  } from "@polyui/svelte/combobox"

  const countries = [
    { value: "India", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/india.png" },
    { value: "China", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/china.png" },
    { value: "Monaco", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/monaco.png" },
    { value: "Serbia", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/serbia.png" },
    { value: "Romania", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/romania.png" },
    { value: "Iraq", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/iraq.png" },
    { value: "Korea", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/korea.png" },
    { value: "Zimbabwe", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/zimbabwe.png" },
  ]

  let value = $state<string | null>(null)
</script>

<Combobox {value} onValueChange={(v) => (value = v)}>
  <ComboboxInput placeholder="Select country..." showTrigger class="w-64" />
  <ComboboxContent>
    <ComboboxList>
      <ComboboxEmpty>No country found.</ComboboxEmpty>
      <ComboboxGroup>
        {#each countries as country}
          <ComboboxItem value={country.value}>
            <img src={country.flag} alt={country.value} class="h-4 w-5 object-cover" />
            {country.value}
          </ComboboxItem>
        {/each}
      </ComboboxGroup>
    </ComboboxList>
  </ComboboxContent>
</Combobox>`

export const ComboboxMultiple = `<script lang="ts">
  import {
    Combobox,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
    ComboboxChips,
    ComboboxChip,
    ComboboxChipsInput,
  } from "@polyui/svelte/combobox"

  const multiFrameworks = [
    { value: "react", label: "React" },
    { value: "nextjs", label: "Next.js" },
    { value: "angular", label: "Angular" },
    { value: "vue", label: "VueJS" },
    { value: "django", label: "Django" },
    { value: "astro", label: "Astro" },
    { value: "remix", label: "Remix" },
    { value: "svelte", label: "Svelte" },
    { value: "solidjs", label: "SolidJS" },
    { value: "qwik", label: "Qwik" },
  ]

  let values = $state<string[]>(["react"])
</script>

<Combobox multiple value={values} onValueChange={(v) => (values = v as string[])}>
  <ComboboxChips class="w-72">
    {#each values as v}
      {@const fw = multiFrameworks.find((f) => f.value === v)}
      {#if fw}
        <ComboboxChip>{fw.label}</ComboboxChip>
      {/if}
    {/each}
    <ComboboxChipsInput placeholder="Add framework..." />
  </ComboboxChips>
  <ComboboxContent>
    <ComboboxList>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxGroup>
        {#each multiFrameworks as fw}
          <ComboboxItem value={fw.value}>{fw.label}</ComboboxItem>
        {/each}
      </ComboboxGroup>
    </ComboboxList>
  </ComboboxContent>
</Combobox>`

export const ComboboxMultipleExpandable = `<script lang="ts">
  import { Badge } from "@polyui/svelte/badge"
  import { XIcon, CircleCheckIcon } from "lucide-svelte"

  const multiFrameworks = [
    { value: "react", label: "React" },
    { value: "nextjs", label: "Next.js" },
    { value: "angular", label: "Angular" },
    { value: "vue", label: "VueJS" },
    { value: "django", label: "Django" },
    { value: "astro", label: "Astro" },
    { value: "remix", label: "Remix" },
    { value: "svelte", label: "Svelte" },
    { value: "solidjs", label: "SolidJS" },
    { value: "qwik", label: "Qwik" },
  ]

  let values = $state<string[]>(["react", "qwik", "solidjs", "angular", "astro"])
  let expanded = $state(false)
  let open = $state(false)

  const maxShown = 2
  const visible = $derived(expanded ? values : values.slice(0, maxShown))
  const hiddenCount = $derived(values.length - visible.length)

  function removeValue(v: string) {
    values = values.filter((x) => x !== v)
  }
  function toggle(v: string) {
    values = values.includes(v) ? values.filter((x) => x !== v) : [...values, v]
  }
</script>

<div class="space-y-2">
  <div
    class="flex min-h-8 w-72 cursor-pointer flex-wrap items-center gap-1 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm"
    onclick={() => (open = !open)}
  >
    {#if values.length > 0}
      {#each visible as v}
        {@const fw = multiFrameworks.find((f) => f.value === v)}
        {#if fw}
          <Badge variant="outline" class="rounded-sm gap-1">
            {fw.label}
            <button onclick={(e) => { e.stopPropagation(); removeValue(v) }} class="opacity-60 hover:opacity-100">
              <XIcon class="size-3" />
            </button>
          </Badge>
        {/if}
      {/each}
      {#if hiddenCount > 0 || expanded}
        <Badge
          variant="outline"
          class="rounded-sm cursor-pointer"
          onclick={(e) => { e.stopPropagation(); expanded = !expanded }}
        >
          {expanded ? "Show Less" : \`+\${hiddenCount} more\`}
        </Badge>
      {/if}
    {:else}
      <span class="text-muted-foreground">Select framework</span>
    {/if}
  </div>
  {#if open}
    <div class="w-72 rounded-md border bg-popover p-1 shadow-md">
      {#each multiFrameworks as fw}
        <button
          class="flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-sm hover:bg-accent"
          onclick={() => toggle(fw.value)}
        >
          {fw.label}
          {#if values.includes(fw.value)}
            <CircleCheckIcon class="size-4 fill-primary stroke-background" />
          {/if}
        </button>
      {/each}
    </div>
  {/if}
</div>`

export const ComboboxMultipleCount = `<script lang="ts">
  import { Badge } from "@polyui/svelte/badge"
  import { CircleCheckIcon } from "lucide-svelte"

  const multiFrameworks = [
    { value: "react", label: "React" },
    { value: "nextjs", label: "Next.js" },
    { value: "angular", label: "Angular" },
    { value: "vue", label: "VueJS" },
    { value: "django", label: "Django" },
    { value: "astro", label: "Astro" },
    { value: "remix", label: "Remix" },
    { value: "svelte", label: "Svelte" },
    { value: "solidjs", label: "SolidJS" },
    { value: "qwik", label: "Qwik" },
  ]

  let values = $state<string[]>(["react", "nextjs", "angular", "vue", "django", "astro"])
  let open = $state(false)

  function toggle(v: string) {
    values = values.includes(v) ? values.filter((x) => x !== v) : [...values, v]
  }
</script>

<div class="space-y-2">
  <button
    class="flex min-h-8 w-72 items-center justify-between rounded-lg border border-input px-2.5 py-1 text-sm"
    onclick={() => (open = !open)}
  >
    {#if values.length > 0}
      <span>
        <Badge variant="outline" class="rounded-sm mr-1">{values.length}</Badge>
        frameworks selected
      </span>
    {:else}
      <span class="text-muted-foreground">Select framework</span>
    {/if}
  </button>
  {#if open}
    <div class="w-72 rounded-md border bg-popover p-1 shadow-md">
      {#each multiFrameworks as fw}
        <button
          class="flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-sm hover:bg-accent"
          onclick={() => toggle(fw.value)}
        >
          {fw.label}
          {#if values.includes(fw.value)}
            <CircleCheckIcon class="size-4 fill-primary stroke-background" />
          {/if}
        </button>
      {/each}
    </div>
  {/if}
</div>`

export const ComboboxSlideIn = `<script lang="ts">
  import {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
  } from "@polyui/svelte/combobox"

  const frameworks = [
    { value: "next.js", label: "Next.js" },
    { value: "sveltekit", label: "SvelteKit" },
    { value: "nuxt.js", label: "Nuxt.js" },
    { value: "remix", label: "Remix" },
    { value: "astro", label: "Astro" },
  ]

  let value = $state<string | null>(null)
</script>

<div class="space-y-2">
  <p class="text-sm text-muted-foreground">Menu slides in from bottom</p>
  <Combobox {value} onValueChange={(v) => (value = v)}>
    <ComboboxInput placeholder="Select framework..." showTrigger class="w-64" />
    <ComboboxContent class="data-[side=bottom]:slide-in-from-bottom-10 duration-300">
      <ComboboxList>
        <ComboboxEmpty>No framework found.</ComboboxEmpty>
        <ComboboxGroup>
          {#each frameworks as fw}
            <ComboboxItem value={fw.value}>{fw.label}</ComboboxItem>
          {/each}
        </ComboboxGroup>
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</div>`

export const ComboboxZoomIn = `<script lang="ts">
  import {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
  } from "@polyui/svelte/combobox"

  const frameworks = [
    { value: "next.js", label: "Next.js" },
    { value: "sveltekit", label: "SvelteKit" },
    { value: "nuxt.js", label: "Nuxt.js" },
    { value: "remix", label: "Remix" },
    { value: "astro", label: "Astro" },
  ]

  let value = $state<string | null>(null)
</script>

<div class="space-y-2">
  <p class="text-sm text-muted-foreground">Menu zooms in from center</p>
  <Combobox {value} onValueChange={(v) => (value = v)}>
    <ComboboxInput placeholder="Select framework..." showTrigger class="w-64" />
    <ComboboxContent class="origin-center duration-500 data-open:zoom-in-75">
      <ComboboxList>
        <ComboboxEmpty>No framework found.</ComboboxEmpty>
        <ComboboxGroup>
          {#each frameworks as fw}
            <ComboboxItem value={fw.value}>{fw.label}</ComboboxItem>
          {/each}
        </ComboboxGroup>
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</div>`
