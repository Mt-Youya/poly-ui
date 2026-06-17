"use client"
import * as React from "react"

export interface PolyUIProviderProps {
  children: React.ReactNode
  /** Default theme: "light" | "dark". Reads from localStorage + html class. */
  defaultTheme?: "light" | "dark" | "system"
}

/**
 * Lightweight PolyUI provider for Next.js App Router.
 * Handles theme persistence (localStorage) and SSR hydration.
 */
export function PolyUIProvider({ children, defaultTheme = "system" }: PolyUIProviderProps) {
  React.useEffect(() => {
    const stored = window.localStorage.getItem("polyui-theme") as PolyUIProviderProps["defaultTheme"] | null
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    const resolved =
      stored === "system" || (!stored && defaultTheme === "system") ? preferred : (stored ?? defaultTheme)

    document.documentElement.classList.toggle("dark", resolved === "dark")
  }, [defaultTheme])

  return <>{children}</>
}
