"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@polyui/core/lib/utils"
import { getDocsDict, t } from "@/lib/docs-i18n"
import type { Lang } from "@/lib/i18n"

interface NavItem {
  title: string
  href: string
}

interface NavGroup {
  title: string
  items: NavItem[]
}

function buildNav(lang: Lang): NavGroup[] {
  const dict = getDocsDict(lang)
  return [
    {
      title: t(dict, "meta.gettingStarted"),
      items: [
        { title: t(dict, "meta.introduction"), href: "/docs" },
        { title: t(dict, "meta.installation"), href: "/docs/installation" },
        { title: t(dict, "meta.theming"), href: "/docs/theming" },
      ],
    },
    {
      title: t(dict, "categories.base"),
      items: [
        { title: t(dict, "nav.alert"), href: "/docs/components/alert" },
        { title: t(dict, "nav.avatar"), href: "/docs/components/avatar" },
        { title: t(dict, "nav.badge"), href: "/docs/components/badge" },
        { title: t(dict, "nav.button"), href: "/docs/components/button" },
        { title: t(dict, "nav.buttonGroup"), href: "/docs/components/button-group" },
        { title: t(dict, "nav.card"), href: "/docs/components/card" },
        { title: t(dict, "nav.kbd"), href: "/docs/components/kbd" },
        { title: t(dict, "nav.label"), href: "/docs/components/label" },
        { title: t(dict, "nav.separator"), href: "/docs/components/separator" },
        { title: t(dict, "nav.skeleton"), href: "/docs/components/skeleton" },
        { title: t(dict, "nav.spinner"), href: "/docs/components/spinner" },
      ],
    },
    {
      title: t(dict, "categories.form"),
      items: [
        { title: t(dict, "nav.checkbox"), href: "/docs/components/checkbox" },
        { title: t(dict, "nav.input"), href: "/docs/components/input" },
        { title: t(dict, "nav.progress"), href: "/docs/components/progress" },
        { title: t(dict, "nav.radioGroup"), href: "/docs/components/radio-group" },
        { title: t(dict, "nav.select"), href: "/docs/components/select" },
        { title: t(dict, "nav.slider"), href: "/docs/components/slider" },
        { title: t(dict, "nav.switch"), href: "/docs/components/switch" },
        { title: t(dict, "nav.textarea"), href: "/docs/components/textarea" },
      ],
    },
    {
      title: t(dict, "categories.navigation"),
      items: [
        { title: t(dict, "nav.accordion"), href: "/docs/components/accordion" },
        { title: t(dict, "nav.breadcrumb"), href: "/docs/components/breadcrumb" },
        { title: t(dict, "nav.pagination"), href: "/docs/components/pagination" },
        { title: t(dict, "nav.tabs"), href: "/docs/components/tabs" },
      ],
    },
    {
      title: t(dict, "categories.overlay"),
      items: [
        { title: t(dict, "nav.alertDialog"), href: "/docs/components/alert-dialog" },
        { title: t(dict, "nav.dialog"), href: "/docs/components/dialog" },
        { title: t(dict, "nav.drawer"), href: "/docs/components/drawer" },
        { title: t(dict, "nav.dropdownMenu"), href: "/docs/components/dropdown-menu" },
        { title: t(dict, "nav.hoverCard"), href: "/docs/components/hover-card" },
        { title: t(dict, "nav.popover"), href: "/docs/components/popover" },
        { title: t(dict, "nav.sheet"), href: "/docs/components/sheet" },
        { title: t(dict, "nav.tooltip"), href: "/docs/components/tooltip" },
      ],
    },
    {
      title: t(dict, "categories.data"),
      items: [
        { title: t(dict, "nav.carousel"), href: "/docs/components/carousel" },
        { title: t(dict, "nav.collapsible"), href: "/docs/components/collapsible" },
        { title: t(dict, "nav.scrollArea"), href: "/docs/components/scroll-area" },
        { title: t(dict, "nav.table"), href: "/docs/components/table" },
      ],
    },
    {
      title: t(dict, "categories.utility"),
      items: [
        { title: t(dict, "nav.calendar"), href: "/docs/components/calendar" },
        { title: t(dict, "nav.command"), href: "/docs/components/command" },
        { title: t(dict, "nav.combobox"), href: "/docs/components/combobox" },
        { title: t(dict, "nav.sonner"), href: "/docs/components/sonner" },
        { title: t(dict, "nav.toggle"), href: "/docs/components/toggle" },
      ],
    },
  ]
}

interface DocsSidebarProps {
  lang: Lang
  onNavigate?: () => void
}

export function DocsSidebar({ lang, onNavigate }: DocsSidebarProps) {
  const pathname = usePathname()
  const nav = buildNav(lang)
  const stripped = pathname.replace(/^\/(zh|en)/, "")

  return (
    <nav aria-label="Documentation navigation" className="w-full">
      {nav.map((group) => (
        <div key={group.title} className="mb-6">
          <p className="mb-2 px-3 font-mono text-[10px] uppercase tracking-[0.08em] text-foreground-subtle">
            {group.title}
          </p>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const active = stripped === item.href || stripped === item.href + "/"
              return (
                <li key={item.href}>
                  <Link
                    href={`/${lang}${item.href}`}
                    onClick={onNavigate}
                    className={cn(
                      "block rounded-md px-3 py-1.5 font-body text-sm transition-colors",
                      active
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground-muted hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {item.title}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
