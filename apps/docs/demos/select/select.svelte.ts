/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const SelectNativeDefault = `<script lang="ts">
  import { NativeSelect, NativeSelectOption } from "@polyui/svelte/native-select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="native-default">Native select default</Label>
  <NativeSelect id="native-default">
    <NativeSelectOption value="1">Male</NativeSelectOption>
    <NativeSelectOption value="2">Female</NativeSelectOption>
    <NativeSelectOption value="3">Other</NativeSelectOption>
  </NativeSelect>
</div>`

export const SelectNativeWithPlaceholder = `<script lang="ts">
  import { NativeSelect, NativeSelectOption } from "@polyui/svelte/native-select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="native-placeholder">Native select with placeholder</Label>
  <NativeSelect id="native-placeholder" value="">
    <NativeSelectOption value="" disabled>Select gender</NativeSelectOption>
    <NativeSelectOption value="1">Male</NativeSelectOption>
    <NativeSelectOption value="2">Female</NativeSelectOption>
    <NativeSelectOption value="3">Other</NativeSelectOption>
  </NativeSelect>
</div>`

export const SelectNativeWithIcon = `<script lang="ts">
  import { NativeSelect, NativeSelectOption } from "@polyui/svelte/native-select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="native-icon">Native select with icon</Label>
  <div class="group relative">
    <NativeSelect id="native-icon" class="pl-9" value="">
      <NativeSelectOption value="" disabled>Pick a movie</NativeSelectOption>
      <NativeSelectOption value="1">Godfather</NativeSelectOption>
      <NativeSelectOption value="2">A Working Man</NativeSelectOption>
      <NativeSelectOption value="3">The Dark Knight</NativeSelectOption>
      <NativeSelectOption value="4">Inception</NativeSelectOption>
    </NativeSelect>
    <div class="text-muted-foreground/80 pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3">
      🎬
    </div>
  </div>
</div>`

export const SelectNativeWithHelperText = `<script lang="ts">
  import { NativeSelect, NativeSelectOption } from "@polyui/svelte/native-select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="native-helper">Native select with helper text</Label>
  <NativeSelect id="native-helper">
    <NativeSelectOption value="1">Florida</NativeSelectOption>
    <NativeSelectOption value="2">California</NativeSelectOption>
    <NativeSelectOption value="3">San Francisco</NativeSelectOption>
    <NativeSelectOption value="4">Alabama</NativeSelectOption>
  </NativeSelect>
  <p class="text-muted-foreground mt-2 text-xs">Select the city you reside in.</p>
</div>`

export const SelectNativeWithError = `<script lang="ts">
  import { NativeSelect, NativeSelectOption } from "@polyui/svelte/native-select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="native-error">Native select with error</Label>
  <NativeSelect id="native-error" aria-invalid>
    <NativeSelectOption value="1">IST (Indian Standard Time)</NativeSelectOption>
    <NativeSelectOption value="2">EST (Eastern Standard Time)</NativeSelectOption>
    <NativeSelectOption value="3">PST (Pacific Standard Time)</NativeSelectOption>
    <NativeSelectOption value="4">GMT (Greenwich Mean Time)</NativeSelectOption>
  </NativeSelect>
  <p class="text-destructive mt-2 text-xs">Please select a valid option.</p>
</div>`

export const SelectNativeRequired = `<script lang="ts">
  import { NativeSelect, NativeSelectOption } from "@polyui/svelte/native-select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="native-required" class="gap-1">
    Native select required <span class="text-destructive">*</span>
  </Label>
  <NativeSelect id="native-required" required>
    <NativeSelectOption value="1">Action</NativeSelectOption>
    <NativeSelectOption value="2">Comedy</NativeSelectOption>
    <NativeSelectOption value="3">Romance</NativeSelectOption>
    <NativeSelectOption value="4">Thriller</NativeSelectOption>
  </NativeSelect>
</div>`

export const SelectNativeWithOptionGroups = `<script lang="ts">
  import { NativeSelect, NativeSelectOption, NativeSelectOptGroup } from "@polyui/svelte/native-select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="native-groups">Native select with option groups</Label>
  <NativeSelect id="native-groups">
    <NativeSelectOptGroup label="Frontend Technologies">
      <NativeSelectOption value="1">HTML</NativeSelectOption>
      <NativeSelectOption value="2">CSS</NativeSelectOption>
      <NativeSelectOption value="3">JavaScript</NativeSelectOption>
    </NativeSelectOptGroup>
    <NativeSelectOptGroup label="Backend Technologies">
      <NativeSelectOption value="4">Node.js</NativeSelectOption>
      <NativeSelectOption value="5">Python</NativeSelectOption>
      <NativeSelectOption value="6">Java</NativeSelectOption>
    </NativeSelectOptGroup>
  </NativeSelect>
</div>`

export const SelectNativeOverlappingLabel = `<script lang="ts">
  import { NativeSelect, NativeSelectOption } from "@polyui/svelte/native-select"
</script>

<div class="group relative w-full max-w-xs">
  <label
    for="native-overlapping"
    class="bg-background text-foreground absolute top-0 left-2 z-10 block -translate-y-1/2 px-1 text-xs font-medium"
  >
    Overlapping label
  </label>
  <NativeSelect id="native-overlapping">
    <NativeSelectOption value="1">Developer</NativeSelectOption>
    <NativeSelectOption value="2">Designer</NativeSelectOption>
    <NativeSelectOption value="3">Manager</NativeSelectOption>
    <NativeSelectOption value="4">QA Engineer</NativeSelectOption>
  </NativeSelect>
</div>`

export const SelectNativeInsetLabel = `<script lang="ts">
  import { NativeSelect, NativeSelectOption } from "@polyui/svelte/native-select"
</script>

<div class="border-input bg-background relative w-full max-w-xs rounded-md border shadow-xs">
  <label for="native-inset" class="text-foreground block px-3 pt-1 text-xs font-medium">
    Inset label
  </label>
  <NativeSelect id="native-inset" value="" class="border-none bg-transparent shadow-none">
    <NativeSelectOption value="" disabled>Pick a movie</NativeSelectOption>
    <NativeSelectOption value="1">Interstellar</NativeSelectOption>
    <NativeSelectOption value="2">Dune</NativeSelectOption>
    <NativeSelectOption value="3">The Matrix</NativeSelectOption>
    <NativeSelectOption value="4">Catch Me If You Can</NativeSelectOption>
  </NativeSelect>
</div>`

export const SelectDefault = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-default">Select default</Label>
  <Select value="apple">
    <SelectTrigger id="select-default" class="w-full">
      <SelectValue placeholder="Select a fruit" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Fruits</SelectLabel>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
        <SelectItem value="grapes">Grapes</SelectItem>
        <SelectItem value="pineapple">Pineapple</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectWithPlaceholder = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-placeholder">Select with placeholder</Label>
  <Select>
    <SelectTrigger id="select-placeholder" class="w-full">
      <SelectValue placeholder="Select a fruit" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Fruits</SelectLabel>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
        <SelectItem value="grapes">Grapes</SelectItem>
        <SelectItem value="pineapple">Pineapple</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectWithHelperText = `<script lang="ts">
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-helper">Select with helper text</Label>
  <Select value="3">
    <SelectTrigger id="select-helper" class="w-full">
      <SelectValue placeholder="Select a framework" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="1">Florida</SelectItem>
      <SelectItem value="2">New York</SelectItem>
      <SelectItem value="3">California</SelectItem>
      <SelectItem value="4">Texas</SelectItem>
    </SelectContent>
  </Select>
  <p class="text-muted-foreground mt-2 text-xs">Select the city you reside in.</p>
</div>`

export const SelectWithError = `<script lang="ts">
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-error">Select with error</Label>
  <Select value="1">
    <SelectTrigger id="select-error" aria-invalid class="w-full">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="1">Tesla</SelectItem>
      <SelectItem value="2">BMW</SelectItem>
      <SelectItem value="3">Audi</SelectItem>
      <SelectItem value="4">Mercedes-Benz</SelectItem>
    </SelectContent>
  </Select>
  <p class="text-destructive mt-2 text-xs">Please select a valid option.</p>
</div>`

export const SelectSizes = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
</script>

<div class="w-full max-w-xs space-y-2">
  <Select>
    <SelectTrigger size="sm" class="w-full">
      <SelectValue placeholder="Small select" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Fruits</SelectLabel>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
  <Select>
    <SelectTrigger class="w-full">
      <SelectValue placeholder="Default select" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Fruits</SelectLabel>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
  <Select>
    <SelectTrigger class="!h-10 w-full">
      <SelectValue placeholder="Large select" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Fruits</SelectLabel>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectDisabled = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-disabled">Disabled</Label>
  <Select value="apple" disabled>
    <SelectTrigger id="select-disabled" class="w-full">
      <SelectValue placeholder="Select a fruit" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Fruits</SelectLabel>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectDisabledOptions = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-disabled-options">Disabled options</Label>
  <Select value="apple">
    <SelectTrigger id="select-disabled-options" class="w-full">
      <SelectValue placeholder="Select a fruit" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Fruits</SelectLabel>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana" disabled>Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
        <SelectItem value="grapes" disabled>Grapes</SelectItem>
        <SelectItem value="pineapple">Pineapple</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectRequired = `<script lang="ts">
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-required" class="gap-1">
    Required <span class="text-destructive">*</span>
  </Label>
  <Select value="2">
    <SelectTrigger id="select-required" class="w-full">
      <SelectValue placeholder="Select a framework" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="1">United States</SelectItem>
      <SelectItem value="2">Japan</SelectItem>
      <SelectItem value="3">Australia</SelectItem>
      <SelectItem value="4">Brazil</SelectItem>
    </SelectContent>
  </Select>
</div>`

export const SelectWithOptionGroups = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-option-groups">With option groups</Label>
  <Select value="7">
    <SelectTrigger id="select-option-groups" class="w-full">
      <SelectValue placeholder="Select a framework" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>North America</SelectLabel>
        <SelectItem value="1">United States</SelectItem>
        <SelectItem value="2">Canada</SelectItem>
        <SelectItem value="3">Mexico</SelectItem>
      </SelectGroup>
      <SelectGroup>
        <SelectLabel>Europe</SelectLabel>
        <SelectItem value="4">United Kingdom</SelectItem>
        <SelectItem value="5">Germany</SelectItem>
        <SelectItem value="6">France</SelectItem>
      </SelectGroup>
      <SelectGroup>
        <SelectLabel>Asia</SelectLabel>
        <SelectItem value="7">India</SelectItem>
        <SelectItem value="8">Japan</SelectItem>
        <SelectItem value="9">China</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectWithSeparator = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-separator">With separator</Label>
  <Select value="7">
    <SelectTrigger id="select-separator" class="w-full">
      <SelectValue placeholder="Select a framework" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>North America</SelectLabel>
        <SelectItem value="1">United States</SelectItem>
        <SelectItem value="2">Canada</SelectItem>
        <SelectItem value="3">Mexico</SelectItem>
      </SelectGroup>
      <SelectSeparator />
      <SelectGroup>
        <SelectLabel>Europe</SelectLabel>
        <SelectItem value="4">United Kingdom</SelectItem>
        <SelectItem value="5">Germany</SelectItem>
        <SelectItem value="6">France</SelectItem>
      </SelectGroup>
      <SelectSeparator />
      <SelectGroup>
        <SelectLabel>Asia</SelectLabel>
        <SelectItem value="7">India</SelectItem>
        <SelectItem value="8">Japan</SelectItem>
        <SelectItem value="9">China</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectTimezone = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-timezone">Timezone</Label>
  <Select>
    <SelectTrigger id="select-timezone" class="w-full">
      <SelectValue placeholder="Select a timezone" />
    </SelectTrigger>
    <SelectContent class="max-h-100">
      <SelectGroup>
        <SelectLabel>North America</SelectLabel>
        <SelectItem value="est">Eastern Standard Time (EST)</SelectItem>
        <SelectItem value="cst">Central Standard Time (CST)</SelectItem>
        <SelectItem value="pst">Pacific Standard Time (PST)</SelectItem>
        <SelectItem value="hst">Hawaii Standard Time (HST)</SelectItem>
      </SelectGroup>
      <SelectGroup>
        <SelectLabel>Europe &amp; Africa</SelectLabel>
        <SelectItem value="gmt">Greenwich Mean Time (GMT)</SelectItem>
        <SelectItem value="cet">Central European Time (CET)</SelectItem>
        <SelectItem value="eet">Eastern European Time (EET)</SelectItem>
      </SelectGroup>
      <SelectGroup>
        <SelectLabel>Asia</SelectLabel>
        <SelectItem value="ist">India Standard Time (IST)</SelectItem>
        <SelectItem value="jst">Japan Standard Time (JST)</SelectItem>
        <SelectItem value="kst">Korea Standard Time (KST)</SelectItem>
      </SelectGroup>
      <SelectGroup>
        <SelectLabel>Australia &amp; Pacific</SelectLabel>
        <SelectItem value="aest">Australian Eastern Standard Time (AEST)</SelectItem>
        <SelectItem value="nzst">New Zealand Standard Time (NZST)</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectNativeMultiple = `<script lang="ts">
  import { NativeSelect, NativeSelectOption } from "@polyui/svelte/native-select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="native-multiple">Native select multiple</Label>
  <div class="border-input overflow-hidden rounded-md border">
    <NativeSelect id="native-multiple" multiple class="rounded-none border-none">
      <NativeSelectOption value="1">Vegetarian</NativeSelectOption>
      <NativeSelectOption value="2">Vegan</NativeSelectOption>
      <NativeSelectOption value="3">Gluten-Free</NativeSelectOption>
      <NativeSelectOption value="4">Halal</NativeSelectOption>
      <NativeSelectOption value="5">Kosher</NativeSelectOption>
      <NativeSelectOption value="6">Dairy-Free</NativeSelectOption>
    </NativeSelect>
  </div>
</div>`

export const SelectWithIcon = `<script lang="ts">
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-icon">Select with icon</Label>
  <Select value="god of wars">
    <SelectTrigger id="select-icon" class="relative w-full pl-9">
      <div class="text-muted-foreground/80 pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3">
        🎬
      </div>
      <SelectValue placeholder="Select a time" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="god of wars">God of Wars</SelectItem>
      <SelectItem value="ghost rider">Ghost Rider</SelectItem>
      <SelectItem value="the cloth">The Cloth</SelectItem>
      <SelectItem value="the possession">The Possession</SelectItem>
    </SelectContent>
  </Select>
</div>`

export const SelectColoredBorder = `<script lang="ts">
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-colored-border">Colored border</Label>
  <Select value="1">
    <SelectTrigger
      id="select-colored-border"
      class="w-full focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20 dark:focus-visible:ring-indigo-500/40"
    >
      <SelectValue placeholder="Select a framework" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="1">Electronics</SelectItem>
      <SelectItem value="2">Clothing</SelectItem>
      <SelectItem value="3">Home Appliances</SelectItem>
      <SelectItem value="4">Books</SelectItem>
    </SelectContent>
  </Select>
</div>`

export const SelectBackgroundColor = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-bg-color">Background color</Label>
  <Select value="hindi">
    <SelectTrigger class="w-full border-sky-600 bg-sky-600/10 text-sky-600 shadow-none focus-visible:border-sky-600 focus-visible:ring-sky-600/20 dark:bg-sky-400/10 dark:text-sky-400 dark:hover:bg-sky-400/10 dark:focus-visible:ring-sky-400/40 [&_svg]:!text-sky-600 dark:[&_svg]:!text-sky-400">
      <SelectValue placeholder="Select a language" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup class="[&_div:focus]:bg-sky-600/20 [&_div:focus]:text-sky-600 dark:[&_div:focus]:bg-sky-400/20 dark:[&_div:focus]:text-sky-400">
        <SelectLabel>Languages</SelectLabel>
        <SelectItem value="hindi">Hindi</SelectItem>
        <SelectItem value="english">English</SelectItem>
        <SelectItem value="spanish">Spanish</SelectItem>
        <SelectItem value="mandarin">Mandarin</SelectItem>
        <SelectItem value="french">French</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectGhost = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-ghost">Ghost</Label>
  <Select value="apple">
    <SelectTrigger class="hover:bg-accent w-full border-none shadow-none dark:bg-transparent">
      <SelectValue placeholder="Select a fruit" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Fruits</SelectLabel>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
        <SelectItem value="grapes">Grapes</SelectItem>
        <SelectItem value="pineapple">Pineapple</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectOverlappingLabel = `<script lang="ts">
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"
</script>

<div class="group relative w-full max-w-xs">
  <label
    for="select-overlapping"
    class="bg-background text-foreground absolute top-0 left-2 z-10 block -translate-y-1/2 px-1 text-xs font-medium group-has-disabled:opacity-50"
  >
    Overlapping label
  </label>
  <Select>
    <SelectTrigger id="select-overlapping" class="dark:!bg-background w-full">
      <SelectValue placeholder="Select a city" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="1">New York</SelectItem>
      <SelectItem value="2">London</SelectItem>
      <SelectItem value="3">Tokyo</SelectItem>
      <SelectItem value="4">Paris</SelectItem>
    </SelectContent>
  </Select>
</div>`

export const SelectInsetLabel = `<script lang="ts">
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"
</script>

<div class="border-input group bg-background focus-within:border-ring focus-within:ring-ring/50 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40 has-aria-invalid:border-destructive relative w-full max-w-xs rounded-md border shadow-xs transition-[color,box-shadow] outline-none focus-within:ring-[3px] has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50">
  <label
    for="select-inset"
    class="text-foreground dark:bg-input/30 dark:group-hover:bg-input/50 block px-3 pt-1 text-xs font-medium"
  >
    Inset label
  </label>
  <Select>
    <SelectTrigger
      id="select-inset"
      class="dark:group-hover:bg-input/50 w-full rounded-t-none border-none bg-transparent shadow-none focus-visible:ring-0"
    >
      <SelectValue placeholder="Select payment method" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="1">Credit Card</SelectItem>
      <SelectItem value="2">Google Pay</SelectItem>
      <SelectItem value="3">PayPal</SelectItem>
      <SelectItem value="4">Bitcoin</SelectItem>
    </SelectContent>
  </Select>
</div>`

export const SelectOptionsWithIcon = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
  import { Guitar, Headphones, MicVocal, Music } from "lucide-svelte"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-options-icon">Options with icon</Label>
  <Select value="rock">
    <SelectTrigger id="select-options-icon" class="w-full">
      <SelectValue placeholder="Select a music genre" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Music Genres</SelectLabel>
        <SelectItem value="rock">
          <Guitar class="size-4" />
          Rock
        </SelectItem>
        <SelectItem value="electronic">
          <Headphones class="size-4" />
          Electronic
        </SelectItem>
        <SelectItem value="pop">
          <MicVocal class="size-4" />
          Pop
        </SelectItem>
        <SelectItem value="jazz">
          <Music class="size-4" />
          Jazz
        </SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectWithLeadingText = `<script lang="ts">
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-leading-text">With leading text</Label>
  <Select value="1">
    <SelectTrigger id="select-leading-text" class="w-full">
      <span>
        Favorite movie: <SelectValue placeholder="Select a movie" />
      </span>
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="1">Inception</SelectItem>
      <SelectItem value="2">Interstellar</SelectItem>
      <SelectItem value="3">The Dark Knight</SelectItem>
      <SelectItem value="4">Pulp Fiction</SelectItem>
    </SelectContent>
  </Select>
</div>`

export const SelectStatus = `<script lang="ts">
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
  import { Circle } from "lucide-svelte"

  const statuses = [
    { value: "1", label: "In Progress", color: "fill-violet-500 text-violet-500" },
    { value: "2", label: "Pending", color: "fill-amber-500 text-amber-500" },
    { value: "3", label: "Completed", color: "fill-emerald-600 text-emerald-600" },
    { value: "4", label: "Cancelled", color: "fill-gray-500 text-gray-500" },
    { value: "5", label: "Rejected", color: "fill-red-500 text-red-500" },
  ]
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-status">Status</Label>
  <Select value="1">
    <SelectTrigger
      id="select-status"
      class="w-full [&>span]:flex [&>span]:items-center [&>span]:gap-2 [&>span_svg]:shrink-0"
    >
      <SelectValue placeholder="Select a status" />
    </SelectTrigger>
    <SelectContent class="[&_*[role=option]>span>svg]:text-muted-foreground/80 [&_*[role=option]]:pr-8 [&_*[role=option]]:pl-2 [&_*[role=option]>span]:right-2 [&_*[role=option]>span]:left-auto [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-2 [&_*[role=option]>span>svg]:shrink-0">
      {#each statuses as { value, label, color }}
        <SelectItem {value}>
          <span class="flex items-center gap-2">
            <Circle class="size-2 {color}" />
            <span class="truncate">{label}</span>
          </span>
        </SelectItem>
      {/each}
    </SelectContent>
  </Select>
</div>`

export const SelectWithFlags = `<script lang="ts">
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"

  const countries = [
    { value: "1", label: "India", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/india.png" },
    { value: "2", label: "China", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/china.png" },
    { value: "3", label: "Monaco", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/monaco.png" },
    { value: "4", label: "Serbia", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/serbia.png" },
    { value: "5", label: "Romania", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/romania.png" },
    { value: "6", label: "Iraq", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/iraq.png" },
    { value: "7", label: "Korea", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/korea.png" },
  ]
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-flags">With flags</Label>
  <Select value="1">
    <SelectTrigger
      id="select-flags"
      class="w-full [&>span]:flex [&>span]:items-center [&>span]:gap-2 [&>span_svg]:shrink-0"
    >
      <SelectValue placeholder="Select a country" />
    </SelectTrigger>
    <SelectContent class="max-h-100 [&_*[role=option]]:pr-8 [&_*[role=option]]:pl-2 [&_*[role=option]>span]:right-2 [&_*[role=option]>span]:left-auto [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-2">
      {#each countries as country}
        <SelectItem value={country.value}>
          <img src={country.flag} alt="{country.label} flag" class="h-4 w-5" />
          <span class="truncate">{country.label}</span>
        </SelectItem>
      {/each}
    </SelectContent>
  </Select>
</div>`

export const SelectWithAvatars = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"

  const users = [
    { id: "1", src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png", fallback: "PG", name: "Phillip George" },
    { id: "2", src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png", fallback: "JD", name: "Jaylon Donin" },
    { id: "3", src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png", fallback: "TC", name: "Tiana Curtis" },
  ]
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-avatars">With avatars</Label>
  <Select value="1">
    <SelectTrigger
      id="select-avatars"
      class="w-full pl-2 [&>span]:flex [&>span]:items-center [&>span]:gap-2 [&>span_img]:shrink-0"
    >
      <SelectValue placeholder="Select a user" />
    </SelectTrigger>
    <SelectContent class="[&_*[role=option]]:pr-8 [&_*[role=option]]:pl-2 [&_*[role=option]>span]:right-2 [&_*[role=option]>span]:left-auto [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-2">
      <SelectGroup>
        <SelectLabel class="pl-2">Impersonate user</SelectLabel>
        {#each users as item}
          <SelectItem value={item.id}>
            <Avatar class="size-5">
              <AvatarImage src={item.src} alt={item.name} class="rounded-full" />
              <AvatarFallback class="text-xs">{item.fallback}</AvatarFallback>
            </Avatar>
            <span class="truncate">{item.name}</span>
          </SelectItem>
        {/each}
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectSlideIn = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-slide-in">Slide-in animation</Label>
  <Select value="apple">
    <SelectTrigger id="select-slide-in" class="w-full">
      <SelectValue placeholder="Select a fruit" />
    </SelectTrigger>
    <SelectContent class="data-[state=open]:slide-in-from-bottom-8 data-[state=open]:zoom-in-100 duration-400">
      <SelectGroup>
        <SelectLabel>Fruits</SelectLabel>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
        <SelectItem value="grapes">Grapes</SelectItem>
        <SelectItem value="pineapple">Pineapple</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`

export const SelectZoomIn = `<script lang="ts">
  import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@polyui/svelte/select"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="select-zoom-in">Zoom-in animation</Label>
  <Select value="apple">
    <SelectTrigger id="select-zoom-in" class="w-full">
      <SelectValue placeholder="Select a fruit" />
    </SelectTrigger>
    <SelectContent class="data-[state=open]:!zoom-in-0 origin-center duration-400">
      <SelectGroup>
        <SelectLabel>Fruits</SelectLabel>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
        <SelectItem value="grapes">Grapes</SelectItem>
        <SelectItem value="pineapple">Pineapple</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`
