"use client"

import * as React from "react"
import { Button } from "../index"
import { Spinner } from "../../spinner/index"
import { cn } from "@polyui/core/lib/utils"
import type { VariantProps } from "class-variance-authority"
import { buttonVariants } from "../index"

export interface LoadingButtonProps extends React.ComponentProps<typeof Button>, VariantProps<typeof buttonVariants> {
  loading?: boolean
  loadingText?: string
}

/**
 * LoadingButton — shows a spinner and optional text while an async action runs.
 * Automatically disables interaction when loading.
 *
 * @example
 * <LoadingButton loading={isPending} loadingText="Saving…" onClick={save}>
 *   Save
 * </LoadingButton>
 */
export function LoadingButton({
  loading = false,
  loadingText,
  disabled,
  children,
  className,
  ...props
}: LoadingButtonProps) {
  return (
    <Button disabled={disabled ?? loading} aria-busy={loading} className={cn("relative", className)} {...props}>
      {loading && <Spinner className="mr-2 size-[1em] shrink-0" aria-hidden="true" />}
      {loading && loadingText ? loadingText : children}
    </Button>
  )
}
