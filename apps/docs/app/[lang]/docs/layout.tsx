import Link from "next/link"
import type { Lang } from "@/lib/i18n"
import { DocsSidebar } from "@/components/docs/DocsSidebar"
import { DocLangSwitcher } from "@/components/docs/DocLangSwitcher"
import { ThemeToggle } from "@/components/docs/ThemeToggle"
import { DocsMobileNav } from "@/components/docs/DocsMobileNav"

interface Props {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}

export default async function DocsLayout({ children, params }: Props) {
  const { lang: rawLang } = await params
  const lang: Lang = rawLang === "en" ? "en" : "zh"

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header
        className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center gap-3 px-4 md:gap-4 md:px-6 border-b border-border"
        style={{ background: "oklch(from var(--background) l c h / 0.92)", backdropFilter: "blur(12px)" }}
      >
        <DocsMobileNav lang={lang} />

        <Link href={`/${lang}`} className="font-display font-bold text-sm text-foreground tracking-tight">
          PolyUI
        </Link>
        <span className="text-border">/</span>
        <span className="font-mono text-xs text-foreground-muted">docs</span>

        <div className="ml-auto flex items-center gap-3 md:gap-4">
          <ThemeToggle />
          <DocLangSwitcher lang={lang} />
          <a
            href="https://github.com/Mt-Youya/poly-ui"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden font-mono text-xs text-foreground-subtle hover:text-foreground transition-colors sm:inline"
          >
            GitHub
          </a>
        </div>
      </header>

      <div className="flex pt-14">
        {/* Sidebar */}
        <aside className="fixed left-0 top-14 bottom-0 w-60 overflow-y-auto border-r border-border py-6 px-3 hidden md:block">
          <DocsSidebar lang={lang} />
        </aside>

        {/* Main content */}
        <main id="main-content" className="flex-1 md:ml-60 min-w-0 py-10">
          <div className="mx-auto max-w-3xl px-8 md:px-12">{children}</div>
        </main>
      </div>
    </div>
  )
}
