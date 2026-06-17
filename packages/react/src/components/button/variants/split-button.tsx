"use client"

import * as React from "react"
import { Button } from "../index"
import { cn } from "@polyui/core/lib/utils"
import type { VariantProps } from "class-variance-authority"
import { buttonVariants } from "../index"

export interface SplitButtonProps extends VariantProps<typeof buttonVariants> {
  children: React.ReactNode
  /** Main action */
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  /** Content for the dropdown panel */
  dropdownContent: React.ReactNode
  disabled?: boolean
  className?: string
}

/**
 * SplitButton — main action button + dropdown trigger combined.
 * Left half fires the primary action; right chevron opens a menu.
 *
 * @example
 * <SplitButton
 *   onClick={publish}
 *   dropdownContent={<DropdownMenu …/>}
 * >
 *   Publish
 * </SplitButton>
 */
export function SplitButton({
  children,
  onClick,
  dropdownContent,
  disabled,
  variant = "default",
  size = "default",
  className,
}: SplitButtonProps) {
  const [open, setOpen] = React.useState(false)
  const menuRef = React.useRef<HTMLDivElement>(null)

  // Close on outside click
  React.useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [open])

  return (
    <div className={cn("relative inline-flex", className)}>
      {/* Primary action */}
      <Button variant={variant} size={size} disabled={disabled} onClick={onClick} className="rounded-r-none border-r-0">
        {children}
      </Button>

      {/* Chevron trigger */}
      <Button
        variant={variant}
        size={size}
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="rounded-l-none px-2"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="sr-only">More options</span>
      </Button>

      {/* Dropdown panel */}
      {open && (
        <div
          ref={menuRef}
          role="menu"
          className="absolute top-full right-0 z-50 mt-1 min-w-[10rem] rounded-lg border border-border bg-card p-1 shadow-lg"
        >
          {dropdownContent}
        </div>
      )}
    </div>
  )
}
