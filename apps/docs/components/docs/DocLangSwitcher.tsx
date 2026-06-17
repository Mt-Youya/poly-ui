"use client"

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LANGS } from "@/lib/i18n"
import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"

interface Props {
  lang: Lang
}

export function DocLangSwitcher({ lang }: Props) {
  const pathname = usePathname()
  const dict = getDocsDict(lang)
  // /zh/docs/components/button → /en/docs/components/button
  const targetLang = LANGS.find((l) => l !== lang) ?? "en"
  const targetPath = pathname.replace(/^\/(zh|en)/, `/${targetLang}`)

  return (
    <Link
      href={targetPath}
      className="font-mono text-xs text-foreground-subtle hover:text-foreground transition-colors"
    >
      {t(dict, "langSwitcher.switchLabel")}
    </Link>
  )
}
