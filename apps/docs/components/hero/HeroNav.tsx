"use client"

import { LangSwitcher } from "@/components/LangSwitcher"
import type { Dictionary, Lang } from "@/lib/i18n"

interface HeroNavProps {
  dict: Dictionary
  lang: Lang
  isDark: boolean
  onToggleDark: () => void
}

export function HeroNav({ dict, lang, isDark, onToggleDark }: HeroNavProps) {
  return (
    <header
      className="fixed flex items-center gap-8 top-4 left-1/2 -translate-x-1/2 rounded-full w-max z-50 py-2 px-5 max-w-[calc(100vw-2rem)]"
      style={{
        background: `oklch(from var(--card) l c h / 0.75)`,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: `1px solid oklch(from var(--border) l c h / 0.5)`,
        boxShadow: `0 4px 24px oklch(0% 0 0 / 0.2)`,
      }}
    >
      <div className="flex items-center gap-[0.6rem]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" fill="var(--primary)" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" fill="oklch(from var(--primary) l c h / 0.5)" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" fill="oklch(from var(--primary) l c h / 0.5)" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" fill="oklch(from var(--primary) l c h / 0.25)" />
        </svg>
        <span className="font-display font-bold text-base text-foreground tracking-[-0.01em]">PolyUI</span>
      </div>

      <nav aria-label="Primary" className="hero-nav-links flex gap-6">
        {[
          { label: dict.nav.architecture, href: "#architecture" },
          { label: dict.nav.components, href: "#gallery" },
          { label: dict.nav.honest, href: "#honest" },
          { label: dict.nav.docs, href: `/${lang}/docs` },
        ].map(({ label, href }) => (
          <a key={href} href={href} className="font-body text-sm text-foreground-muted no-underline font-medium">
            {label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <LangSwitcher lang={lang} />

        <button
          onClick={onToggleDark}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Light mode" : "Dark mode"}
          className="flex items-center justify-center w-7 h-7 rounded-full cursor-pointer text-foreground-muted shrink-0 bg-transparent"
          style={{ border: `1px solid oklch(from var(--border) l c h / 0.6)` }}
        >
          {isDark ? (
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

        <a
          href="#install"
          className="font-body text-sm font-semibold bg-primary text-primary-foreground rounded-full no-underline whitespace-nowrap py-[0.35rem] px-4"
        >
          {dict.nav.getStarted}
        </a>
      </div>
    </header>
  )
}
