"use client"

import { useEffect, useRef, useState } from "react"
import { LangSwitcher } from "@/components/LangSwitcher"
import type { Dictionary, Lang } from "@/lib/i18n"
import { Menu, Moon, Sun, X } from "lucide-react"
import { BrandLogo } from "../BrandLogo"

interface HeroNavProps {
  dict: Dictionary
  lang: Lang
  isDark: boolean
  onToggleDark: () => void
}

export function HeroNav({ dict, lang, isDark, onToggleDark }: HeroNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const navItems = [
    { label: dict.nav.architecture, href: "#architecture" },
    { label: dict.nav.components, href: "#gallery" },
    { label: dict.nav.honest, href: "#honest" },
    { label: dict.nav.docs, href: `/${lang}/docs` },
  ]
  const themeLabel = lang === "zh" ? (isDark ? "切换亮色" : "切换暗色") : isDark ? "Light mode" : "Dark mode"

  useEffect(() => {
    if (!mobileOpen) return

    const onPointerDown = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setMobileOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false)
    }

    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [mobileOpen])

  return (
    <header
      ref={navRef}
      className="fixed top-[calc(env(safe-area-inset-top)+1rem)] left-4 right-4 z-50 flex items-center justify-between gap-3 rounded-full py-2 px-4 md:left-1/2 md:right-auto md:w-max md:-translate-x-1/2 md:gap-8 md:px-5"
      style={{
        background: `oklch(from var(--card) l c h / 0.75)`,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: `1px solid oklch(from var(--border) l c h / 0.5)`,
        boxShadow: `0 4px 24px oklch(0% 0 0 / 0.2)`,
      }}
    >
      <div className="flex items-center gap-[0.6rem]">
        <BrandLogo />
        <span className="font-display font-bold text-base text-foreground tracking-[-0.01em]">PolyUI</span>
      </div>

      <nav aria-label="Primary" className="hidden gap-6 md:flex">
        {navItems.map(({ label, href }) => (
          <a key={href} href={href} className="font-body text-sm text-foreground-muted no-underline font-medium">
            {label}
          </a>
        ))}
      </nav>

      <div className="hidden items-center gap-2 md:flex">
        <LangSwitcher lang={lang} />

        <button
          type="button"
          onClick={onToggleDark}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Light mode" : "Dark mode"}
          className="flex items-center justify-center w-7 h-7 rounded-full cursor-pointer text-foreground-muted shrink-0 bg-transparent"
          style={{ border: `1px solid oklch(from var(--border) l c h / 0.6)` }}
        >
          {isDark ? <Sun size={13} aria-hidden="true" /> : <Moon size={13} aria-hidden="true" />}
        </button>

        <a
          href="#install"
          className="font-body text-sm font-semibold bg-primary text-primary-foreground rounded-full no-underline whitespace-nowrap py-[0.35rem] px-4"
        >
          {dict.nav.getStarted}
        </a>
      </div>

      <div className="flex items-center gap-2 md:hidden">
        <LangSwitcher lang={lang} />
        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="hero-mobile-nav"
          className="flex items-center justify-center w-8 h-8 rounded-full cursor-pointer text-foreground-muted shrink-0 bg-transparent"
          style={{ border: `1px solid oklch(from var(--border) l c h / 0.6)` }}
        >
          {mobileOpen ? <X size={15} aria-hidden="true" /> : <Menu size={15} aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="hero-mobile-nav"
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] rounded-2xl p-2 md:hidden"
          style={{
            background: `var(--card)`,
            border: `1px solid oklch(from var(--border) l c h / 0.62)`,
            boxShadow: `0 18px 44px oklch(0% 0 0 / 0.32)`,
          }}
        >
          <nav aria-label="Mobile primary" className="flex flex-col">
            {navItems.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 font-body text-sm font-medium text-foreground no-underline"
              >
                {label}
              </a>
            ))}
          </nav>

          <div
            className="mt-2 flex items-center justify-between gap-2 rounded-xl px-3 py-2"
            style={{ borderTop: `1px solid oklch(from var(--border) l c h / 0.5)` }}
          >
            <button
              type="button"
              onClick={() => {
                onToggleDark()
                setMobileOpen(false)
              }}
              className="flex items-center gap-2 bg-transparent p-0 font-body text-sm font-medium text-foreground-muted"
            >
              {isDark ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
              {themeLabel}
            </button>
            <a
              href="#install"
              onClick={() => setMobileOpen(false)}
              className="font-body text-sm font-semibold bg-primary text-primary-foreground rounded-full no-underline whitespace-nowrap py-[0.35rem] px-3"
            >
              {dict.nav.getStarted}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
