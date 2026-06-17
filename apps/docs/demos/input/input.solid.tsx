// @ts-nocheck — 此文件仅供文档代码展示（?raw 读取），不在 Next.js React 环境下运行
import { createSignal } from "solid-js"
import { Input } from "@polyui/solid/input"
import { Label } from "@polyui/solid/label"
import { Button } from "@polyui/solid/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@polyui/solid/select"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@polyui/solid/input-group"
import {
  CheckIcon,
  UserIcon,
  MailIcon,
  SearchIcon,
  EyeIcon,
  EyeOffIcon,
  DownloadIcon,
  SendHorizonalIcon,
  CircleXIcon,
  LoaderCircleIcon,
  MicIcon,
  XIcon,
} from "lucide-solid"

export function InputBasic() {
  return <Input type="email" placeholder="Email address" class="max-w-xs" />
}

export function InputWithLabel() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="email-label">Input with label</Label>
      <Input id="email-label" type="email" placeholder="Email address" />
    </div>
  )
}

export function InputRequired() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="email-required" class="gap-1">
        Required input <span class="text-destructive">*</span>
      </Label>
      <Input id="email-required" type="email" placeholder="Email address" required />
    </div>
  )
}

export function InputDisabled() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="email-disabled">Disabled input</Label>
      <Input id="email-disabled" type="email" placeholder="Email address" disabled />
    </div>
  )
}

export function InputReadOnly() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="email-readonly">Read-only input</Label>
      <Input
        id="email-readonly"
        type="email"
        placeholder="Email address"
        value="example@xyz.com"
        class="read-only:bg-muted"
        readOnly
      />
    </div>
  )
}

export function InputSizes() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Input type="text" placeholder="Small input" class="h-7" />
      <Input type="text" placeholder="Default input" />
      <Input type="text" placeholder="Large input" class="h-10" />
    </div>
  )
}

export function InputHelperText() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="email-helper">With helper text</Label>
      <Input id="email-helper" type="email" placeholder="Email address" />
      <p class="text-muted-foreground text-xs">We'll never share your email with anyone else.</p>
    </div>
  )
}

export function InputHintText() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <div class="flex items-center justify-between gap-1">
        <Label for="email-hint">With hint text</Label>
        <span class="text-muted-foreground text-xs">Optional field</span>
      </div>
      <Input id="email-hint" type="email" placeholder="Email address" />
    </div>
  )
}

export function InputError() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="email-error">Input with error</Label>
      <Input
        id="email-error"
        type="email"
        placeholder="Email address"
        class="peer"
        value="invalid@email.com"
        aria-invalid
      />
      <p class="text-muted-foreground peer-aria-invalid:text-destructive text-xs">This email is invalid.</p>
    </div>
  )
}

export function InputStartIcon() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-start-icon">With start icon</Label>
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <InputGroupText>
            <UserIcon class="size-4" />
          </InputGroupText>
        </InputGroupAddon>
        <InputGroupInput id="input-start-icon" type="text" placeholder="Username" />
      </InputGroup>
    </div>
  )
}

export function InputEndIcon() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-end-icon">With end icon</Label>
      <InputGroup>
        <InputGroupInput id="input-end-icon" type="email" placeholder="Email address" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>
            <MailIcon class="size-4" />
          </InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export function InputStartTextAddon() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-start-text">With start text add-on</Label>
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput id="input-start-text" type="text" placeholder="shadcnstudio.com" />
      </InputGroup>
    </div>
  )
}

export function InputEndTextAddon() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-end-text">With end text add-on</Label>
      <InputGroup>
        <InputGroupInput id="input-end-text" type="text" placeholder="shadcnstudio" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export function InputBothAddons() {
  return (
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
    </div>
  )
}

export function InputWithButton() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-with-btn">With button</Label>
      <div class="flex gap-2">
        <Input id="input-with-btn" type="email" placeholder="Email address" />
        <Button type="submit">Subscribe</Button>
      </div>
    </div>
  )
}

export function InputEndInlineButton() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-inline-btn">With end inline button</Label>
      <InputGroup>
        <InputGroupInput id="input-inline-btn" type="email" placeholder="Email address" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" variant="ghost">
            <SendHorizonalIcon class="size-4" />
            <span class="sr-only">Subscribe</span>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export function InputIconButton() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-icon-btn">With icon button (end)</Label>
      <InputGroup>
        <InputGroupInput id="input-icon-btn" type="email" placeholder="Email address" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" variant="ghost">
            <DownloadIcon class="size-4" />
            <span class="sr-only">Download</span>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export function InputPassword() {
  const [isVisible, setIsVisible] = createSignal(false)
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-password">Password</Label>
      <InputGroup>
        <InputGroupInput id="input-password" type={isVisible() ? "text" : "password"} placeholder="Password" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            variant="ghost"
            onClick={() => setIsVisible((prev) => !prev)}
            aria-label={isVisible() ? "Hide password" : "Show password"}
          >
            {isVisible() ? <EyeOffIcon class="size-4" /> : <EyeIcon class="size-4" />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export function InputClear() {
  const [value, setValue] = createSignal("Click to clear")
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-clear">With clear button</Label>
      <InputGroup>
        <InputGroupInput
          id="input-clear"
          type="text"
          placeholder="Type something..."
          value={value()}
          onInput={(e) => setValue(e.currentTarget.value)}
        />
        {value() && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" variant="ghost" onClick={() => setValue("")}>
              <CircleXIcon class="size-4" />
              <span class="sr-only">Clear input</span>
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
    </div>
  )
}

export function InputCharacterLimit() {
  const maxLength = 50
  const [value, setValue] = createSignal("")
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-charlimit">Character limit</Label>
      <InputGroup>
        <InputGroupInput
          id="input-charlimit"
          type="text"
          placeholder="Username"
          value={value()}
          maxLength={maxLength}
          onInput={(e) => {
            if (e.currentTarget.value.length <= maxLength) setValue(e.currentTarget.value)
          }}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText class="text-xs tabular-nums">
            {value().length}/{maxLength}
          </InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export function InputSearch() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-search">Search with keyboard shortcut</Label>
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <InputGroupText>
            <SearchIcon class="size-4" />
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
    </div>
  )
}

export function InputSearchWithMic() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-search-mic">Search with icon and mic</Label>
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <InputGroupText>
            <SearchIcon class="size-4" />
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
            <MicIcon class="size-4" />
            <span class="sr-only">Press to speak</span>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export function InputSearchLoader() {
  const [value, setValue] = createSignal("")
  const [isLoading, setIsLoading] = createSignal(false)
  const handleInput = (e) => {
    const v = e.currentTarget.value
    setValue(v)
    if (v) {
      setIsLoading(true)
      setTimeout(() => setIsLoading(false), 500)
    } else {
      setIsLoading(false)
    }
  }
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-search-loader">Search with loader</Label>
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <InputGroupText>
            <SearchIcon class="size-4" />
          </InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          id="input-search-loader"
          type="search"
          placeholder="Search..."
          value={value()}
          onInput={handleInput}
          class="[&::-webkit-search-cancel-button]:appearance-none"
        />
        {isLoading() && (
          <InputGroupAddon align="inline-end">
            <InputGroupText>
              <LoaderCircleIcon class="size-4 animate-spin" />
            </InputGroupText>
          </InputGroupAddon>
        )}
      </InputGroup>
    </div>
  )
}

export function InputFile() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-file">File input</Label>
      <Input
        id="input-file"
        type="file"
        class="text-muted-foreground file:border-input file:text-foreground p-0 pr-3 italic file:mr-3 file:h-full file:border-0 file:border-r file:border-solid file:bg-transparent file:px-3 file:text-sm file:font-medium file:not-italic"
      />
    </div>
  )
}

export function InputDate() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-date">Date input</Label>
      <Input id="input-date" type="date" />
    </div>
  )
}

export function InputTime() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-time">Time input</Label>
      <Input id="input-time" type="time" />
    </div>
  )
}

export function InputColor() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-color">Color input</Label>
      <Input id="input-color" type="color" class="h-8 w-full cursor-pointer px-2" />
    </div>
  )
}

export function InputOverlappingLabel() {
  return (
    <div class="group relative w-full max-w-xs">
      <Label
        for="input-overlapping"
        class="absolute top-0 left-2.5 z-10 block -translate-y-1/2 rounded-sm bg-card px-1.5 text-xs font-medium text-muted-foreground"
      >
        Overlapping label
      </Label>
      <Input id="input-overlapping" type="email" placeholder="Email address" class="h-9" />
    </div>
  )
}

export function InputFloatingLabel() {
  return (
    <div class="group relative w-full max-w-xs">
      <label
        for="input-floating"
        class="origin-start absolute top-1/2 block -translate-y-1/2 cursor-text px-2 text-sm text-muted-foreground transition-all group-focus-within:pointer-events-none group-focus-within:top-0 group-focus-within:cursor-default group-focus-within:text-xs group-focus-within:font-medium group-focus-within:text-foreground has-[+input:not(:placeholder-shown)]:pointer-events-none has-[+input:not(:placeholder-shown)]:top-0 has-[+input:not(:placeholder-shown)]:cursor-default has-[+input:not(:placeholder-shown)]:text-xs has-[+input:not(:placeholder-shown)]:font-medium has-[+input:not(:placeholder-shown)]:text-foreground"
      >
        <span class="inline-flex rounded-sm bg-card px-1.5">Floating label</span>
      </label>
      <Input id="input-floating" type="email" placeholder=" " />
    </div>
  )
}

export function InputInsetLabel() {
  return (
    <div class="border-input bg-background focus-within:border-ring focus-within:ring-ring/50 relative w-full max-w-xs rounded-lg border shadow-xs transition-[color,box-shadow] outline-none focus-within:ring-3">
      <label for="input-inset" class="text-foreground block px-3 pt-1 text-xs font-medium">
        Inset label
      </label>
      <input
        id="input-inset"
        type="email"
        placeholder="Email address"
        class="text-foreground placeholder:text-muted-foreground flex h-8 w-full bg-transparent px-3 pb-1 text-sm focus-visible:outline-none"
      />
    </div>
  )
}

export function InputPasswordStrength() {
  const [password, setPassword] = createSignal("")
  const [isVisible, setIsVisible] = createSignal(false)
  const strengthRequirements = [
    { regex: /.{12,}/, text: "At least 12 characters" },
    { regex: /[a-z]/, text: "At least 1 lowercase letter" },
    { regex: /[A-Z]/, text: "At least 1 uppercase letter" },
    { regex: /[0-9]/, text: "At least 1 number" },
  ]
  const getColor = (score) => {
    if (score === 0) return "bg-border"
    if (score <= 1) return "bg-destructive"
    if (score <= 2) return "bg-orange-500"
    if (score <= 3) return "bg-amber-500"
    return "bg-green-500"
  }
  const getText = (score) => {
    if (score === 0) return "Enter a password"
    if (score <= 2) return "Weak password"
    if (score <= 3) return "Medium password"
    return "Strong password"
  }
  const strength = () => strengthRequirements.map((req) => ({ met: req.regex.test(password()), text: req.text }))
  const strengthScore = () => strength().filter((r) => r.met).length
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-pw-strength">Password strength</Label>
      <InputGroup>
        <InputGroupInput
          id="input-pw-strength"
          type={isVisible() ? "text" : "password"}
          placeholder="Password"
          value={password()}
          onInput={(e) => setPassword(e.currentTarget.value)}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" variant="ghost" onClick={() => setIsVisible((prev) => !prev)}>
            {isVisible() ? <EyeOffIcon class="size-4" /> : <EyeIcon class="size-4" />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <div class="flex h-1 w-full gap-1">
        {Array.from({ length: 4 }).map((_, index) => (
          <span
            class={`h-full flex-1 rounded-full transition-all duration-500 ${index < strengthScore() ? getColor(strengthScore()) : "bg-border"}`}
          />
        ))}
      </div>
      <p class="text-foreground text-sm font-medium">{getText(strengthScore())}</p>
      <ul class="space-y-1">
        {strength().map((req) => (
          <li class="flex items-center gap-2">
            <span class={req.met ? "text-green-600 dark:text-green-400" : "text-muted-foreground"}>
              {req.met ? "✓" : "✗"}
            </span>
            <span class={`text-xs ${req.met ? "text-green-600 dark:text-green-400" : "text-muted-foreground"}`}>
              {req.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function InputStartSelect() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-start-select">With start select</Label>
      <div class="flex rounded-lg shadow-xs">
        <Select defaultValue="https://">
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
        <Input
          id="input-start-select"
          type="text"
          placeholder="shadcnstudio.com"
          class="-ms-px rounded-l-none shadow-none"
        />
      </div>
    </div>
  )
}

export function InputEndSelect() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-end-select">With end select</Label>
      <div class="flex rounded-lg shadow-xs">
        <Input
          id="input-end-select"
          type="text"
          placeholder="shadcnstudio"
          class="-me-px rounded-r-none shadow-none focus-visible:z-1"
        />
        <Select defaultValue=".com">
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
    </div>
  )
}

export function InputEndButtonJoined() {
  return (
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
    </div>
  )
}

export function InputCharactersLeft() {
  const maxLength = 12
  const [value, setValue] = createSignal("")
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-chars-left">Characters left</Label>
      <Input
        id="input-chars-left"
        type="text"
        placeholder="Username"
        value={value()}
        maxLength={maxLength}
        onInput={(e) => {
          if (e.currentTarget.value.length <= maxLength) setValue(e.currentTarget.value)
        }}
      />
      <p class="text-muted-foreground text-xs">
        <span class="tabular-nums">{maxLength - value().length}</span> characters left
      </p>
    </div>
  )
}

export function InputPasswordStrengthV2() {
  const [password, setPassword] = createSignal("")
  const [isVisible, setIsVisible] = createSignal(false)
  const strengthReqsV2 = [
    { regex: /.{12,}/, text: "At least 12 characters" },
    { regex: /[a-z]/, text: "At least 1 lowercase letter" },
    { regex: /[A-Z]/, text: "At least 1 uppercase letter" },
    { regex: /[0-9]/, text: "At least 1 number" },
    { regex: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/, text: "At least 1 special character" },
  ]
  const getColor = (score) => {
    if (score === 0) return "bg-border"
    if (score <= 1) return "bg-destructive"
    if (score <= 2) return "bg-orange-500"
    if (score <= 3) return "bg-amber-500"
    if (score === 4) return "bg-yellow-400"
    return "bg-green-500"
  }
  const getText = (score) => {
    if (score === 0) return "Enter a password"
    if (score <= 2) return "Weak password"
    if (score <= 3) return "Medium password"
    if (score === 4) return "Strong password"
    return "Very strong password"
  }
  const strength = () => strengthReqsV2.map((req) => ({ met: req.regex.test(password()), text: req.text }))
  const strengthScore = () => strength().filter((r) => r.met).length
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label for="input-pw-strength-v2">Password strength v2</Label>
      <div class="relative mb-3">
        <InputGroup>
          <InputGroupInput
            id="input-pw-strength-v2"
            type={isVisible() ? "text" : "password"}
            placeholder="Password"
            value={password()}
            onInput={(e) => setPassword(e.currentTarget.value)}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-xs"
              variant="ghost"
              onClick={() => setIsVisible((prev) => !prev)}
              aria-label={isVisible() ? "Hide password" : "Show password"}
            >
              {isVisible() ? <EyeOffIcon class="size-4" /> : <EyeIcon class="size-4" />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
      <div class="flex h-1 w-full gap-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            class={`h-full flex-1 rounded-full transition-all duration-500 ease-out ${index < strengthScore() ? getColor(strengthScore()) : "bg-border"}`}
          />
        ))}
      </div>
      <p class="text-foreground text-sm font-medium">{getText(strengthScore())}. Must contain:</p>
      <ul class="space-y-1.5">
        {strength().map((req) => (
          <li class="flex items-center gap-2">
            {req.met ? (
              <CheckIcon class="size-4 text-green-600 dark:text-green-400" />
            ) : (
              <XIcon class="text-muted-foreground size-4" />
            )}
            <span class={`text-xs ${req.met ? "text-green-600 dark:text-green-400" : "text-muted-foreground"}`}>
              {req.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
