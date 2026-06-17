"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"

interface Props {
  lang: Lang
}

export function LangSwitcher({ lang }: Props) {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const dict = getDocsDict(lang)
  const containerRef = useRef<HTMLDivElement>(null)

  /* Close on click-outside */
  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [open])

  /* Close on Escape */
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", handler)
    return () => document.removeEventListener("keydown", handler)
  }, [open])

  const switchTo = (target: Lang) => {
    if (target === lang) {
      setOpen(false)
      return
    }
    // Persist preference in cookie (1 year)
    document.cookie = `polyui-lang=${target};path=/;max-age=31536000;SameSite=Lax`
    setOpen(false)
    // Navigate to the new locale URL: replace /zh with /en or vice versa
    router.push(window.location.pathname.replace(`/${lang}`, `/${target}`))
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={`Language: ${t(dict, "langSwitcher.full")}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-[0.3rem] bg-transparent rounded-full py-[0.3rem] px-[0.6rem] cursor-pointer font-mono text-xs text-foreground-muted tracking-[0.02em] min-h-[28px]"
        style={{
          border: `1px solid oklch(from var(--border) l c h / 0.6)`,
          transition: `border-color var(--duration-fast) var(--ease-out)`,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = `var(--border)`)}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = `oklch(from var(--border) l c h / 0.6)`)}
      >
        {/* Globe SVG */}
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="8" cy="8" rx="2.8" ry="6.5" stroke="currentColor" strokeWidth="1.2" />
          <line x1="1.5" y1="8" x2="14.5" y2="8" stroke="currentColor" strokeWidth="1.2" />
          <line x1="2.5" y1="5" x2="13.5" y2="5" stroke="currentColor" strokeWidth="1" />
          <line x1="2.5" y1="11" x2="13.5" y2="11" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span>{t(dict, "langSwitcher.short")}</span>
        {/* Chevron */}
        <svg
          width="9"
          height="9"
          viewBox="0 0 10 10"
          fill="none"
          aria-hidden="true"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: `transform var(--duration-fast) var(--ease-out)`,
          }}
        >
          <path
            d="M2 3.5l3 3 3-3"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div
          role="listbox"
          aria-label="Language"
          className="absolute right-0 min-w-[110px] bg-card border border-border rounded-md overflow-hidden z-[100]"
          style={{
            top: "calc(100% + 6px)",
            boxShadow: `0 8px 24px oklch(0% 0 0 / 0.28)`,
          }}
        >
          {(["zh", "en"] as Lang[]).map((l) => (
            <button
              key={l}
              role="option"
              aria-selected={l === lang}
              onClick={() => switchTo(l)}
              className="flex items-center justify-between w-full py-2 px-[0.875rem] border-0 cursor-pointer font-body text-sm text-left"
              style={{
                background: l === lang ? `oklch(from var(--primary) l c h / 0.08)` : "transparent",
                color: l === lang ? `var(--primary)` : `var(--foreground)`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = `var(--accent)`)}
              onMouseLeave={(e) =>
                (e.currentTarget.style.background =
                  l === lang ? `oklch(from var(--primary) l c h / 0.08)` : "transparent")
              }
            >
              {t(getDocsDict(l), "langSwitcher.full")}
              {l === lang && (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path
                    d="M2 6l3 3 5-5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
