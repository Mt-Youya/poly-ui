// @ts-nocheck — 此文件仅供文档代码展示（?raw 读取），不在 Next.js React 环境下运行
import { Textarea } from "@polyui/solid/textarea"
import { Label } from "@polyui/solid/label"
import { Button } from "@polyui/solid/button"
import { HomeIcon } from "lucide-solid"

export function TextareaBasic() {
  return <Textarea placeholder="Type your message here." class="w-full max-w-xs" />
}

export function TextareaWithLabel() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label>Your message</Label>
      <Textarea placeholder="Type your feedback here." />
    </div>
  )
}

export function TextareaInvalid() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label>Invalid</Label>
      <Textarea aria-invalid placeholder="Type your feedback here." />
      <p class="text-destructive text-xs">Please provide useful feedback.</p>
    </div>
  )
}

export function TextareaPlaceholder() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label>Placeholder</Label>
      <Textarea placeholder="Enter your message..." />
    </div>
  )
}

export function TextareaDisabled() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label>Disabled</Label>
      <Textarea placeholder="Type your feedback here." disabled />
    </div>
  )
}

export function TextareaReadOnly() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label>Read Only</Label>
      <Textarea class="read-only:bg-muted" value="Read only text" placeholder="Type your feedback here." readOnly />
    </div>
  )
}

export function TextareaWithButton() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label>With Button</Label>
      <Textarea placeholder="Type your feedback here." />
      <Button size="sm">Submit Feedback</Button>
    </div>
  )
}

export function TextareaAutoGrow() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label>Auto Grow</Label>
      <Textarea
        placeholder="Type your feedback here."
        class="field-sizing-content max-h-30 min-h-0 resize-none py-1.75"
      />
    </div>
  )
}

export function TextareaFilled() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label>Filled</Label>
      <Textarea class="bg-muted border-transparent shadow-none" placeholder="Type your feedback here." />
    </div>
  )
}

export function TextareaSizes() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Textarea class="min-h-10 py-1.5" placeholder="Small" />
      <Textarea placeholder="Medium" />
      <Textarea class="min-h-20 py-2.5" placeholder="Large" />
    </div>
  )
}

export function TextareaStartIcon() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label>Start Icon</Label>
      <div class="relative">
        <div class="text-muted-foreground pointer-events-none absolute top-2.5 left-0 flex items-center justify-center pl-3 peer-disabled:opacity-50">
          <HomeIcon class="size-4" />
          <span class="sr-only">Address</span>
        </div>
        <Textarea placeholder="Address" class="peer pl-9" />
      </div>
    </div>
  )
}

export function TextareaEndIcon() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label>End Icon</Label>
      <div class="relative">
        <div class="text-muted-foreground pointer-events-none absolute top-2.5 right-0 flex items-center justify-center pr-3 peer-disabled:opacity-50">
          <HomeIcon class="size-4" />
          <span class="sr-only">Address</span>
        </div>
        <Textarea placeholder="Address" class="peer pr-9" />
      </div>
    </div>
  )
}

export function TextareaNoResize() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label>No Resize</Label>
      <Textarea placeholder="Type your feedback here." class="[resize:none]" />
    </div>
  )
}

export function TextareaOverlappingLabel() {
  return (
    <div class="relative w-full max-w-xs space-y-2">
      <Label class="bg-background text-foreground absolute top-0 left-2 z-10 block -translate-y-1/2 px-1 text-xs font-medium group-has-disabled:opacity-50">
        Overlapping Label
      </Label>
      <Textarea class="!bg-background" />
    </div>
  )
}

export function TextareaFloatingLabel() {
  return (
    <div class="group relative w-full max-w-xs space-y-2">
      <label class="origin-start text-muted-foreground/70 group-focus-within:text-foreground has-[+textarea:not(:placeholder-shown)]:text-foreground absolute top-0 block translate-y-2 cursor-text px-2 text-sm transition-all group-focus-within:pointer-events-none group-focus-within:-translate-y-1/2 group-focus-within:cursor-default group-focus-within:text-xs group-focus-within:font-medium has-[+textarea:not(:placeholder-shown)]:pointer-events-none has-[+textarea:not(:placeholder-shown)]:-translate-y-1/2 has-[+textarea:not(:placeholder-shown)]:cursor-default has-[+textarea:not(:placeholder-shown)]:text-xs has-[+textarea:not(:placeholder-shown)]:font-medium">
        <span class="bg-background inline-flex px-1">Floating Label</span>
      </label>
      <Textarea placeholder=" " class="!bg-background" />
    </div>
  )
}

export function TextareaInsetLabel() {
  return (
    <div class="border-input bg-background focus-within:border-ring focus-within:ring-ring/50 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40 has-aria-invalid:border-destructive relative w-full max-w-xs rounded-md border shadow-xs transition-[color,box-shadow] outline-none focus-within:ring-[3px] has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50">
      <label class="text-foreground block px-3 pt-1 text-xs font-medium">Inset Label</label>
      <textarea class="text-foreground placeholder:text-muted-foreground/70 flex min-h-14 w-full px-3 pb-2 text-sm focus-visible:outline-none" />
    </div>
  )
}

export function TextareaCharacterCount() {
  return (
    <div class="w-full max-w-xs space-y-2">
      <Label>Character Count</Label>
      <Textarea placeholder="Type your feedback here." maxLength={200} />
      <p class="text-muted-foreground text-xs">
        <span class="tabular-nums">200</span> characters left
      </p>
    </div>
  )
}
