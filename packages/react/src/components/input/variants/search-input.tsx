"use client"

import * as React from "react"

import { cn } from "@polyui/core/lib/utils"
import { Input } from "../index"
import { Button } from "@polyui/react/button"

interface SearchInputProps extends Omit<React.ComponentProps<"input">, "value" | "onChange" | "type"> {
  onSearch?: (value: string) => void
  onClear?: () => void
  placeholder?: string
}

function SearchInput({ onSearch, onClear, placeholder = "Search…", className, ...props }: SearchInputProps) {
  const [value, setValue] = React.useState("")

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue(e.target.value)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      onSearch?.(value)
    }
    if (e.key === "Escape") {
      handleClear()
    }
  }

  function handleClear() {
    setValue("")
    onClear?.()
  }

  return (
    <div className={cn("relative flex items-center", className)}>
      {/* Search icon */}
      <span className="pointer-events-none absolute left-2.5 flex shrink-0 text-muted-foreground">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          fill="currentColor"
          className="size-4"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
            clipRule="evenodd"
          />
        </svg>
      </span>

      <Input
        type="search"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={cn("pl-8", value && "pr-8")}
        {...props}
      />

      {/* Clear button */}
      {value && (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-2.5 text-muted-foreground hover:text-foreground"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="size-4"
            aria-hidden="true"
          >
            <path d="M5.28 4.22a.75.75 0 0 0-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 1 0 1.06 1.06L8 9.06l2.72 2.72a.75.75 0 1 0 1.06-1.06L9.06 8l2.72-2.72a.75.75 0 0 0-1.06-1.06L8 6.94 5.28 4.22Z" />
          </svg>
        </Button>
      )}
    </div>
  )
}

export { SearchInput }
export type { SearchInputProps }
