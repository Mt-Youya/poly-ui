"use client"

import Link from "next/link"
import type { Dictionary, Lang } from "@/lib/i18n"

/* ── 页脚 ──────────────────────────────────────────────────────── */
export function Footer({ dict }: { dict: Dictionary; lang: Lang }) {
  return (
    <footer
      className="px-6 md:px-10 py-10 mt-4"
      style={{
        borderTop: `1px solid oklch(from var(--border) l c h / 0.4)`,
      }}
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* 品牌 */}
        <div className="flex items-center gap-2.5">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7" rx="1.5" fill="var(--primary)" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" fill="oklch(from var(--primary) l c h / 0.5)" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" fill="oklch(from var(--primary) l c h / 0.5)" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" fill="oklch(from var(--primary) l c h / 0.25)" />
          </svg>
          <span className="font-display font-bold text-sm text-foreground">PolyUI</span>
          <span className="font-body text-xs text-foreground-subtle">MIT License</span>
        </div>

        {/* 链接 */}
        <nav aria-label={dict.footer.navLabel} className="flex gap-6 flex-wrap">
          {[
            { href: "#gallery", label: dict.footer.links.components },
            { href: "#architecture", label: dict.footer.links.architecture },
            { href: "#honest", label: dict.footer.links.honest },
            { href: "#install", label: dict.footer.links.install },
            { href: "#", label: dict.footer.links.changelog },
            { href: "https://github.com/Mt-Youya/poly-ui", label: dict.footer.links.github },
          ].map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className="font-body text-sm text-foreground-subtle no-underline hover:text-foreground-muted focus:text-foreground-muted"
              style={{
                transition: `color var(--duration-fast) var(--ease-out)`,
              }}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* 技术栈说明 */}
        <p className="font-mono text-xs text-foreground-muted whitespace-nowrap">
          TypeScript · Tailwind v4 · pnpm · Turborepo
        </p>
      </div>
    </footer>
  )
}
