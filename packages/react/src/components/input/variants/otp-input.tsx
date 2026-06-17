"use client"

import * as React from "react"

import { cn } from "@polyui/core/lib/utils"

interface OtpInputProps {
  length?: number
  onComplete?: (value: string) => void
  value?: string
  onChange?: (value: string) => void
  className?: string
  disabled?: boolean
}

function OtpInput({
  length = 6,
  onComplete,
  value: controlledValue,
  onChange,
  className,
  disabled = false,
}: OtpInputProps) {
  const isControlled = controlledValue !== undefined
  const [internalValue, setInternalValue] = React.useState("")
  const value = isControlled ? controlledValue : internalValue

  const refs = React.useRef<Array<HTMLInputElement | null>>([])

  const digits = Array.from({ length }, (_, i) => value[i] ?? "")

  function updateValue(nextValue: string) {
    if (!isControlled) {
      setInternalValue(nextValue)
    }
    onChange?.(nextValue)
    if (nextValue.length === length) {
      onComplete?.(nextValue)
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>, index: number) {
    const raw = e.target.value.replace(/\D/g, "")
    if (!raw) return

    // Take the last typed digit (handles paste of multiple chars too)
    const char = raw[raw.length - 1]
    const next = value.slice(0, index) + char + value.slice(index + 1)
    updateValue(next)

    // Move focus to next slot
    if (index < length - 1) {
      refs.current[index + 1]?.focus()
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>, index: number) {
    if (e.key === "Backspace") {
      e.preventDefault()
      if (digits[index]) {
        // Clear current slot
        const next = value.slice(0, index) + "" + value.slice(index + 1)
        updateValue(next)
      } else if (index > 0) {
        // Move to previous slot and clear it
        const prev = index - 1
        const next = value.slice(0, prev) + "" + value.slice(prev + 1)
        updateValue(next)
        refs.current[prev]?.focus()
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault()
      refs.current[index - 1]?.focus()
    } else if (e.key === "ArrowRight" && index < length - 1) {
      e.preventDefault()
      refs.current[index + 1]?.focus()
    }
  }

  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault()
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length)
    if (!pasted) return
    updateValue(pasted.padEnd(value.length > pasted.length ? value.length : pasted.length, "").slice(0, length))
    // Focus the slot after the last pasted digit
    const nextFocus = Math.min(pasted.length, length - 1)
    refs.current[nextFocus]?.focus()
  }

  return (
    <div className={cn("flex items-center gap-2", className)} role="group" aria-label="One-time password input">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            refs.current[index] = el
          }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={digit}
          disabled={disabled}
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${index + 1} of ${length}`}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          className={cn(
            "size-10 rounded-lg border border-input bg-transparent text-center text-base font-medium tabular-nums text-foreground caret-transparent transition-colors outline-none",
            "placeholder:text-muted-foreground",
            "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
            "disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
            digit && "border-foreground/20 bg-muted/40"
          )}
        />
      ))}
    </div>
  )
}

export { OtpInput }
export type { OtpInputProps }
