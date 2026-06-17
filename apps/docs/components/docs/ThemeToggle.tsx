"use client"

import { useEffect, useState } from "react"

const STORAGE_KEY = "polyui-theme"

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    // 以 localStorage 为准，与根 layout FOUC 脚本保持一致
    const dark = localStorage.getItem(STORAGE_KEY) !== "light"
    setIsDark(dark)
    if (!dark) {
      document.documentElement.setAttribute("data-theme", "light")
    } else {
      document.documentElement.removeAttribute("data-theme")
    }
  }, [])

  const toggle = () => {
    const next = !isDark
    setIsDark(next)
    if (next) {
      document.documentElement.removeAttribute("data-theme")
      localStorage.removeItem(STORAGE_KEY)
    } else {
      document.documentElement.setAttribute("data-theme", "light")
      localStorage.setItem(STORAGE_KEY, "light")
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="flex items-center justify-center w-7 h-7 rounded-full cursor-pointer text-foreground-muted hover:text-foreground transition-colors bg-transparent shrink-0"
      style={{ border: "1px solid oklch(from var(--border) l c h / 0.6)" }}
    >
      {isDark ? (
        // Sun
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.3" />
          <path
            d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M11.2 4.8l-1.4 1.4M4.8 11.2l-1.4 1.4"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        // Moon
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M13.5 10.5A6 6 0 015.5 2.5a5 5 0 000 10 6 6 0 008-2z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  )
}
