/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const InputBasic = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
</script>

<Input type="email" placeholder="Email address" class="max-w-xs" />`

export const InputWithLabel = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="email-label">Input with label</Label>
  <Input id="email-label" type="email" placeholder="Email address" />
</div>`

export const InputDisabled = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="email-disabled">Disabled input</Label>
  <Input id="email-disabled" type="email" placeholder="Email address" disabled />
</div>`

export const InputSizes = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
</script>

<div class="w-full max-w-xs space-y-2">
  <Input type="text" placeholder="Small input" class="h-7" />
  <Input type="text" placeholder="Default input" />
  <Input type="text" placeholder="Large input" class="h-10" />
</div>`

export const InputHelperText = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="email-helper">With helper text</Label>
  <Input id="email-helper" type="email" placeholder="Email address" />
  <p class="text-muted-foreground text-xs">We'll never share your email with anyone else.</p>
</div>`

export const InputError = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="email-error">Input with error</Label>
  <Input
    id="email-error"
    type="email"
    placeholder="Email address"
    class="peer"
    value="invalid@email.com"
    aria-invalid="true"
  />
  <p class="text-muted-foreground peer-aria-invalid:text-destructive text-xs">This email is invalid.</p>
</div>`

export const InputRequired = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="email-required" class="gap-1">
    Required input <span class="text-destructive">*</span>
  </Label>
  <Input id="email-required" type="email" placeholder="Email address" required />
</div>`

export const InputReadOnly = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="email-readonly">Read-only input</Label>
  <Input
    id="email-readonly"
    type="email"
    placeholder="Email address"
    value="example@xyz.com"
    class="read-only:bg-muted"
    readonly
  />
</div>`

export const InputHintText = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <div class="flex items-center justify-between gap-1">
    <Label for="email-hint">With hint text</Label>
    <span class="text-muted-foreground text-xs">Optional field</span>
  </div>
  <Input id="email-hint" type="email" placeholder="Email address" />
</div>`

export const InputStartIcon = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@polyui/svelte/input-group"
  import { User } from "lucide-svelte"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-start-icon">With start icon</Label>
  <InputGroup>
    <InputGroupAddon align="inline-start">
      <InputGroupText>
        <User class="size-4" />
      </InputGroupText>
    </InputGroupAddon>
    <InputGroupInput id="input-start-icon" type="text" placeholder="Username" />
  </InputGroup>
</div>`

export const InputEndIcon = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@polyui/svelte/input-group"
  import { Mail } from "lucide-svelte"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-end-icon">With end icon</Label>
  <InputGroup>
    <InputGroupInput id="input-end-icon" type="email" placeholder="Email address" />
    <InputGroupAddon align="inline-end">
      <InputGroupText>
        <Mail class="size-4" />
      </InputGroupText>
    </InputGroupAddon>
  </InputGroup>
</div>`

export const InputStartTextAddon = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@polyui/svelte/input-group"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-start-text">With start text add-on</Label>
  <InputGroup>
    <InputGroupAddon align="inline-start">
      <InputGroupText>https://</InputGroupText>
    </InputGroupAddon>
    <InputGroupInput id="input-start-text" type="text" placeholder="shadcnstudio.com" />
  </InputGroup>
</div>`

export const InputEndTextAddon = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@polyui/svelte/input-group"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-end-text">With end text add-on</Label>
  <InputGroup>
    <InputGroupInput id="input-end-text" type="text" placeholder="shadcnstudio" />
    <InputGroupAddon align="inline-end">
      <InputGroupText>.com</InputGroupText>
    </InputGroupAddon>
  </InputGroup>
</div>`

export const InputBothAddons = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@polyui/svelte/input-group"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-both">With both add-ons</Label>
  <InputGroup>
    <InputGroupAddon align="inline-start">
      <InputGroupText>https://</InputGroupText>
    </InputGroupAddon>
    <InputGroupInput id="input-both" type="text" placeholder="shadcnstudio" />
    <InputGroupAddon align="inline-end">
      <InputGroupText>.com</InputGroupText>
    </InputGroupAddon>
  </InputGroup>
</div>`

export const InputWithButton = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
  import { Button } from "@polyui/svelte/button"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-with-btn">With button</Label>
  <div class="flex gap-2">
    <Input id="input-with-btn" type="email" placeholder="Email address" />
    <Button type="submit">Subscribe</Button>
  </div>
</div>`

export const InputEndInlineButton = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@polyui/svelte/input-group"
  import { SendHorizonal } from "lucide-svelte"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-inline-btn">With end inline button</Label>
  <InputGroup>
    <InputGroupInput id="input-inline-btn" type="email" placeholder="Email address" />
    <InputGroupAddon align="inline-end">
      <InputGroupButton size="icon-xs" variant="ghost">
        <SendHorizonal class="size-4" />
        <span class="sr-only">Subscribe</span>
      </InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</div>`

export const InputIconButton = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@polyui/svelte/input-group"
  import { Download } from "lucide-svelte"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-icon-btn">With icon button (end)</Label>
  <InputGroup>
    <InputGroupInput id="input-icon-btn" type="email" placeholder="Email address" />
    <InputGroupAddon align="inline-end">
      <InputGroupButton size="icon-xs" variant="ghost">
        <Download class="size-4" />
        <span class="sr-only">Download</span>
      </InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</div>`

export const InputPassword = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@polyui/svelte/input-group"
  import { Eye, EyeOff } from "lucide-svelte"

  let isVisible = $state(false)
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-password">Password</Label>
  <InputGroup>
    <InputGroupInput id="input-password" type={isVisible ? "text" : "password"} placeholder="Password" />
    <InputGroupAddon align="inline-end">
      <InputGroupButton
        size="icon-xs"
        variant="ghost"
        onclick={() => (isVisible = !isVisible)}
        aria-label={isVisible ? "Hide password" : "Show password"}
      >
        {#if isVisible}
          <EyeOff class="size-4" />
        {:else}
          <Eye class="size-4" />
        {/if}
      </InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</div>`

export const InputClear = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@polyui/svelte/input-group"
  import { CircleX } from "lucide-svelte"

  let value = $state("Click to clear")
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-clear">With clear button</Label>
  <InputGroup>
    <InputGroupInput
      id="input-clear"
      type="text"
      placeholder="Type something..."
      bind:value
    />
    {#if value}
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" variant="ghost" onclick={() => (value = "")}>
          <CircleX class="size-4" />
          <span class="sr-only">Clear input</span>
        </InputGroupButton>
      </InputGroupAddon>
    {/if}
  </InputGroup>
</div>`

export const InputCharacterLimit = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@polyui/svelte/input-group"

  const maxLength = 50
  let value = $state("")
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-charlimit">Character limit</Label>
  <InputGroup>
    <InputGroupInput
      id="input-charlimit"
      type="text"
      placeholder="Username"
      bind:value
      maxlength={maxLength}
      oninput={(e) => {
        if (e.currentTarget.value.length > maxLength) value = value.slice(0, maxLength)
      }}
    />
    <InputGroupAddon align="inline-end">
      <InputGroupText class="text-xs tabular-nums">
        {value.length}/{maxLength}
      </InputGroupText>
    </InputGroupAddon>
  </InputGroup>
</div>`

export const InputSearch = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@polyui/svelte/input-group"
  import { Search } from "lucide-svelte"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-search">Search with keyboard shortcut</Label>
  <InputGroup>
    <InputGroupAddon align="inline-start">
      <InputGroupText>
        <Search class="size-4" />
      </InputGroupText>
    </InputGroupAddon>
    <InputGroupInput
      id="input-search"
      type="search"
      placeholder="Search..."
      class="[&::-webkit-search-cancel-button]:appearance-none"
    />
    <InputGroupAddon align="inline-end">
      <kbd class="text-muted-foreground bg-accent inline-flex h-5 max-h-full items-center rounded border px-1 font-[inherit] text-[0.625rem] font-medium">
        ⌘k
      </kbd>
    </InputGroupAddon>
  </InputGroup>
</div>`

export const InputSearchWithMic = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from "@polyui/svelte/input-group"
  import { Search, Mic } from "lucide-svelte"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-search-mic">Search with icon and mic</Label>
  <InputGroup>
    <InputGroupAddon align="inline-start">
      <InputGroupText>
        <Search class="size-4" />
      </InputGroupText>
    </InputGroupAddon>
    <InputGroupInput
      id="input-search-mic"
      type="search"
      placeholder="Search..."
      class="[&::-webkit-search-cancel-button]:appearance-none"
    />
    <InputGroupAddon align="inline-end">
      <InputGroupButton size="icon-xs" variant="ghost">
        <Mic class="size-4" />
        <span class="sr-only">Press to speak</span>
      </InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</div>`

export const InputSearchLoader = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@polyui/svelte/input-group"
  import { Search, LoaderCircle } from "lucide-svelte"

  let value = $state("")
  let isLoading = $state(false)

  function handleInput(e: Event) {
    const v = (e.currentTarget as HTMLInputElement).value
    value = v
    if (v) {
      isLoading = true
      setTimeout(() => (isLoading = false), 500)
    } else {
      isLoading = false
    }
  }
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-search-loader">Search with loader</Label>
  <InputGroup>
    <InputGroupAddon align="inline-start">
      <InputGroupText>
        <Search class="size-4" />
      </InputGroupText>
    </InputGroupAddon>
    <InputGroupInput
      id="input-search-loader"
      type="search"
      placeholder="Search..."
      {value}
      oninput={handleInput}
      class="[&::-webkit-search-cancel-button]:appearance-none"
    />
    {#if isLoading}
      <InputGroupAddon align="inline-end">
        <InputGroupText>
          <LoaderCircle class="size-4 animate-spin" />
        </InputGroupText>
      </InputGroupAddon>
    {/if}
  </InputGroup>
</div>`

export const InputFile = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-file">File input</Label>
  <Input
    id="input-file"
    type="file"
    class="text-muted-foreground file:border-input file:text-foreground p-0 pr-3 italic file:mr-3 file:h-full file:border-0 file:border-r file:border-solid file:bg-transparent file:px-3 file:text-sm file:font-medium file:not-italic"
  />
</div>`

export const InputDate = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-date">Date input</Label>
  <Input id="input-date" type="date" />
</div>`

export const InputTime = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-time">Time input</Label>
  <Input id="input-time" type="time" />
</div>`

export const InputColor = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-color">Color input</Label>
  <Input id="input-color" type="color" class="h-8 w-full cursor-pointer px-2" />
</div>`

export const InputOverlappingLabel = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="group relative w-full max-w-xs">
  <Label
    for="input-overlapping"
    class="absolute top-0 left-2.5 z-10 block -translate-y-1/2 rounded-sm bg-card px-1.5 text-xs font-medium text-muted-foreground"
  >
    Overlapping label
  </Label>
  <Input id="input-overlapping" type="email" placeholder="Email address" class="h-9" />
</div>`

export const InputFloatingLabel = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
</script>

<div class="group relative w-full max-w-xs">
  <label
    for="input-floating"
    class="origin-start absolute top-1/2 block -translate-y-1/2 cursor-text px-2 text-sm text-muted-foreground transition-all group-focus-within:pointer-events-none group-focus-within:top-0 group-focus-within:cursor-default group-focus-within:text-xs group-focus-within:font-medium group-focus-within:text-foreground has-[+input:not(:placeholder-shown)]:pointer-events-none has-[+input:not(:placeholder-shown)]:top-0 has-[+input:not(:placeholder-shown)]:cursor-default has-[+input:not(:placeholder-shown)]:text-xs has-[+input:not(:placeholder-shown)]:font-medium has-[+input:not(:placeholder-shown)]:text-foreground"
  >
    <span class="inline-flex rounded-sm bg-card px-1.5">Floating label</span>
  </label>
  <Input id="input-floating" type="email" placeholder=" " />
</div>`

export const InputInsetLabel = `<div class="border-input bg-background focus-within:border-ring focus-within:ring-ring/50 relative w-full max-w-xs rounded-lg border shadow-xs transition-[color,box-shadow] outline-none focus-within:ring-3">
  <label for="input-inset" class="text-foreground block px-3 pt-1 text-xs font-medium">
    Inset label
  </label>
  <input
    id="input-inset"
    type="email"
    placeholder="Email address"
    class="text-foreground placeholder:text-muted-foreground flex h-8 w-full bg-transparent px-3 pb-1 text-sm focus-visible:outline-none"
  />
</div>`

export const InputPasswordStrength = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@polyui/svelte/input-group"
  import { Eye, EyeOff } from "lucide-svelte"

  const strengthRequirements = [
    { regex: /.{12,}/, text: "At least 12 characters" },
    { regex: /[a-z]/, text: "At least 1 lowercase letter" },
    { regex: /[A-Z]/, text: "At least 1 uppercase letter" },
    { regex: /[0-9]/, text: "At least 1 number" },
  ]

  let password = $state("")
  let isVisible = $state(false)

  const strength = $derived(strengthRequirements.map((req) => ({ met: req.regex.test(password), text: req.text })))
  const strengthScore = $derived(strength.filter((r) => r.met).length)

  function getColor(score: number) {
    if (score === 0) return "bg-border"
    if (score <= 1) return "bg-destructive"
    if (score <= 2) return "bg-orange-500"
    if (score <= 3) return "bg-amber-500"
    return "bg-green-500"
  }

  function getText(score: number) {
    if (score === 0) return "Enter a password"
    if (score <= 2) return "Weak password"
    if (score <= 3) return "Medium password"
    return "Strong password"
  }
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-pw-strength">Password strength</Label>
  <InputGroup>
    <InputGroupInput
      id="input-pw-strength"
      type={isVisible ? "text" : "password"}
      placeholder="Password"
      bind:value={password}
    />
    <InputGroupAddon align="inline-end">
      <InputGroupButton size="icon-xs" variant="ghost" onclick={() => (isVisible = !isVisible)}>
        {#if isVisible}
          <EyeOff class="size-4" />
        {:else}
          <Eye class="size-4" />
        {/if}
      </InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
  <div class="flex h-1 w-full gap-1">
    {#each Array.from({ length: 4 }) as _, index}
      <span
        class="h-full flex-1 rounded-full transition-all duration-500 {index < strengthScore ? getColor(strengthScore) : 'bg-border'}"
      />
    {/each}
  </div>
  <p class="text-foreground text-sm font-medium">{getText(strengthScore)}</p>
  <ul class="space-y-1">
    {#each strength as req}
      <li class="flex items-center gap-2">
        <span class={req.met ? "text-green-600 dark:text-green-400" : "text-muted-foreground"}>
          {req.met ? "✓" : "✗"}
        </span>
        <span class="text-xs {req.met ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}">
          {req.text}
        </span>
      </li>
    {/each}
  </ul>
</div>`

export const InputStartSelect = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"

  let protocol = $state("https://")
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-start-select">With start select</Label>
  <div class="flex rounded-lg shadow-xs">
    <Select bind:value={protocol}>
      <SelectTrigger class="rounded-r-none shadow-none focus-visible:z-1 w-fit">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="https://">https://</SelectItem>
        <SelectItem value="http://">http://</SelectItem>
        <SelectItem value="ftp://">ftp://</SelectItem>
        <SelectItem value="sftp://">sftp://</SelectItem>
      </SelectContent>
    </Select>
    <Input id="input-start-select" type="text" placeholder="shadcnstudio.com" class="-ms-px rounded-l-none shadow-none" />
  </div>
</div>`

export const InputEndSelect = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/svelte/select"

  let tld = $state(".com")
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-end-select">With end select</Label>
  <div class="flex rounded-lg shadow-xs">
    <Input
      id="input-end-select"
      type="text"
      placeholder="shadcnstudio"
      class="-me-px rounded-r-none shadow-none focus-visible:z-1"
    />
    <Select bind:value={tld}>
      <SelectTrigger class="rounded-l-none shadow-none w-fit">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value=".com">.com</SelectItem>
        <SelectItem value=".org">.org</SelectItem>
        <SelectItem value=".net">.net</SelectItem>
      </SelectContent>
    </Select>
  </div>
</div>`

export const InputEndButtonJoined = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"
  import { Button } from "@polyui/svelte/button"
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-end-btn-joined">With end button (joined)</Label>
  <div class="flex rounded-lg shadow-xs">
    <Input
      id="input-end-btn-joined"
      type="email"
      placeholder="Email address"
      class="-me-px rounded-r-none shadow-none focus-visible:z-1"
    />
    <Button class="rounded-l-none">Subscribe</Button>
  </div>
</div>`

export const InputCharactersLeft = `<script lang="ts">
  import { Input } from "@polyui/svelte/input"
  import { Label } from "@polyui/svelte/label"

  const maxLength = 12
  let value = $state("")
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-chars-left">Characters left</Label>
  <Input
    id="input-chars-left"
    type="text"
    placeholder="Username"
    bind:value
    maxlength={maxLength}
    oninput={(e) => {
      if ((e.currentTarget as HTMLInputElement).value.length > maxLength)
        value = value.slice(0, maxLength)
    }}
  />
  <p class="text-muted-foreground text-xs">
    <span class="tabular-nums">{maxLength - value.length}</span> characters left
  </p>
</div>`

export const InputPasswordStrengthV2 = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@polyui/svelte/input-group"
  import { Eye, EyeOff, Check, X } from "lucide-svelte"

  const strengthReqsV2 = [
    { regex: /.{12,}/, text: "At least 12 characters" },
    { regex: /[a-z]/, text: "At least 1 lowercase letter" },
    { regex: /[A-Z]/, text: "At least 1 uppercase letter" },
    { regex: /[0-9]/, text: "At least 1 number" },
    { regex: /[!@#$%^&*()_+\\-=[\\]{};':"\\\\|,.<>\\/?]/, text: "At least 1 special character" },
  ]

  let password = $state("")
  let isVisible = $state(false)

  const strength = $derived(strengthReqsV2.map((req) => ({ met: req.regex.test(password), text: req.text })))
  const strengthScore = $derived(strength.filter((r) => r.met).length)

  function getColor(score: number) {
    if (score === 0) return "bg-border"
    if (score <= 1) return "bg-destructive"
    if (score <= 2) return "bg-orange-500"
    if (score <= 3) return "bg-amber-500"
    if (score === 4) return "bg-yellow-400"
    return "bg-green-500"
  }

  function getText(score: number) {
    if (score === 0) return "Enter a password"
    if (score <= 2) return "Weak password"
    if (score <= 3) return "Medium password"
    if (score === 4) return "Strong password"
    return "Very strong password"
  }
</script>

<div class="w-full max-w-xs space-y-2">
  <Label for="input-pw-strength-v2">Password strength v2</Label>
  <div class="relative mb-3">
    <InputGroup>
      <InputGroupInput
        id="input-pw-strength-v2"
        type={isVisible ? "text" : "password"}
        placeholder="Password"
        bind:value={password}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          size="icon-xs"
          variant="ghost"
          onclick={() => (isVisible = !isVisible)}
          aria-label={isVisible ? "Hide password" : "Show password"}
        >
          {#if isVisible}
            <EyeOff class="size-4" />
          {:else}
            <Eye class="size-4" />
          {/if}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  </div>
  <div class="flex h-1 w-full gap-1">
    {#each Array.from({ length: 5 }) as _, index}
      <span
        class="h-full flex-1 rounded-full transition-all duration-500 ease-out {index < strengthScore ? getColor(strengthScore) : 'bg-border'}"
      />
    {/each}
  </div>
  <p class="text-foreground text-sm font-medium">{getText(strengthScore)}. Must contain:</p>
  <ul class="space-y-1.5">
    {#each strength as req}
      <li class="flex items-center gap-2">
        {#if req.met}
          <Check class="size-4 text-green-600 dark:text-green-400" />
        {:else}
          <X class="text-muted-foreground size-4" />
        {/if}
        <span class="text-xs {req.met ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}">
          {req.text}
        </span>
      </li>
    {/each}
  </ul>
</div>`
