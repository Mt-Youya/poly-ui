"use client"

import { useState } from "react"
import { getDocsDict, t } from "@/lib/docs-i18n"
import type { Lang } from "@/lib/i18n"

export function CopyButton({ code, lang = "zh" }: { code: string; lang?: Lang }) {
  const [copied, setCopied] = useState(false)
  const dict = getDocsDict(lang)

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <button
      onClick={copy}
      className="font-mono text-xs text-foreground-subtle hover:text-foreground transition-colors px-2 py-0.5 rounded"
    >
      {copied ? t(dict, "common.copiedBtn") : t(dict, "common.copyBtn")}
    </button>
  )
}
