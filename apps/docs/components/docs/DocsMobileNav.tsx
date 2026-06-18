"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import type { Lang } from "@/lib/i18n"
import { DocsSidebar } from "./DocsSidebar"

interface DocsMobileNavProps {
  lang: Lang
}

export function DocsMobileNav({ lang }: DocsMobileNavProps) {
  const [open, setOpen] = useState(false)
  const menuLabel = lang === "zh" ? "目录" : "Menu"

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={
          open
            ? lang === "zh"
              ? "关闭文档导航"
              : "Close docs navigation"
            : lang === "zh"
              ? "打开文档导航"
              : "Open docs navigation"
        }
        aria-expanded={open}
        aria-controls="docs-mobile-nav"
        className="flex items-center gap-1.5 rounded-full bg-transparent px-2.5 py-1.5 font-mono text-xs text-foreground-muted"
        style={{ border: "1px solid oklch(from var(--border) l c h / 0.6)" }}
      >
        {open ? <X size={14} aria-hidden="true" /> : <Menu size={14} aria-hidden="true" />}
        {menuLabel}
      </button>

      {open && (
        <div
          id="docs-mobile-nav"
          className="fixed left-0 right-0 top-14 z-50 max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-border bg-background px-3 py-4"
        >
          <DocsSidebar lang={lang} onNavigate={() => setOpen(false)} />
        </div>
      )}
    </div>
  )
}
