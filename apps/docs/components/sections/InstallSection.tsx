"use client"

import { useState } from "react"
import { INSTALL_COMMANDS } from "@/lib/framework-code"
import type { Dictionary, Lang } from "@/lib/i18n"

/* ── ⑤ Install：框架选择 + 安装命令 ────────────────────────────────
   四个 tab（Next.js / Nuxt / SvelteKit / SolidStart），
   点击切换后命令块内容更新。
   复制按钮有简短的"已复制"反馈，1.5s 后恢复。
────────────────────────────────────────────────────────────── */

const TABS = [
  { id: "next", label: "Next.js" },
  { id: "nuxt", label: "Nuxt" },
  { id: "sveltekit", label: "SvelteKit" },
  { id: "solidstart", label: "SolidStart" },
]

export function InstallSection({ dict, lang }: { dict: Dictionary; lang: Lang }) {
  const [activeTab, setActiveTab] = useState("next")
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMANDS[activeTab])
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch (e) {
      console.warn(e)
    }
  }

  return (
    <section id="install" className="section px-6 md:px-10" aria-labelledby="install-heading">
      <p className="font-mono text-xs text-foreground-subtle tracking-[0.06em] uppercase mb-3">
        {dict.install.eyebrow}
      </p>
      <h2 id="install-heading" className="font-display font-bold text-3xl tracking-[-0.02em] text-foreground mb-3">
        {dict.install.heading}
      </h2>
      <p className="prose-width mb-10 font-body text-lg text-foreground-muted leading-relaxed">{dict.install.sub}</p>

      <div className="max-w-2xl">
        {/* Tab list */}
        <div
          role="tablist"
          aria-label={dict.install.ariaSelectFramework}
          className="flex gap-1 p-1 rounded-t-lg bg-muted border border-border border-b-0"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-4 py-1.5 rounded-md font-mono text-xs font-medium cursor-pointer"
              style={{
                color: activeTab === tab.id ? "var(--primary)" : "var(--foreground-muted)",
                background: activeTab === tab.id ? "oklch(from var(--primary) l c h / 0.1)" : "transparent",
                border:
                  activeTab === tab.id ? "1px solid oklch(from var(--primary) l c h / 0.3)" : "1px solid transparent",
                transition: "all var(--duration-fast) var(--ease-out)",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Command block */}
        <div className="relative rounded-b-xl rounded-tr-xl bg-background border border-border">
          <pre className="p-5 pr-16 overflow-x-auto font-mono text-sm text-foreground leading-[1.7] m-0">
            <code>
              {INSTALL_COMMANDS[activeTab].split("\n").map((line, i) => (
                <div key={i}>
                  <span className="text-foreground-subtle mr-2">$</span>
                  <span className="syntax-keyword">{line.replace(/^.*\$ /, "")}</span>
                </div>
              ))}
            </code>
          </pre>

          {/* Copy button */}
          <button
            onClick={handleCopy}
            aria-label={dict.install.ariaCopy}
            className="absolute top-3 right-3 px-2.5 py-1.5 rounded-md font-mono text-xs cursor-pointer"
            style={{
              color: copied ? "var(--primary)" : "var(--foreground-subtle)",
              background: copied ? "oklch(from var(--primary) l c h / 0.1)" : "var(--muted)",
              border: copied ? "1px solid oklch(from var(--primary) l c h / 0.3)" : "1px solid var(--border)",
              transition: "all var(--duration-fast) var(--ease-out)",
            }}
          >
            {copied ? dict.install.copiedBtn : dict.install.copyBtn}
          </button>
        </div>

        {/* CTA links */}
        <div className="flex gap-4 mt-8">
          <a
            href="#gallery"
            className="px-5 py-2.5 rounded-md font-medium no-underline font-body text-sm bg-secondary text-secondary-foreground border border-border"
          >
            {dict.install.cta1}
          </a>
          <a
            href={`/${lang}/docs`}
            className="px-5 py-2.5 rounded-md font-medium no-underline font-body text-sm text-foreground-muted hover:text-foreground"
            style={{
              transition: "color var(--duration-fast) var(--ease-out)",
            }}
          >
            {dict.install.cta2}
          </a>
        </div>
      </div>
    </section>
  )
}
