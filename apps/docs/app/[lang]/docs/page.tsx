import Link from "next/link"
import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { getDocsDict, t } from "@/lib/docs-i18n"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function DocsPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  const codeComment = t(dict, "pages.docsIndex.codeComment")

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="font-mono text-xs text-primary tracking-[0.06em] uppercase mb-3">
          {t(dict, "pages.docsIndex.badge")}
        </p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-4">
          {t(dict, "pages.docsIndex.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed max-w-2xl">
          {t(dict, "pages.docsIndex.sub")}
        </p>
      </div>

      {/* Feature cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { title: t(dict, "pages.docsIndex.feat1Title"), body: t(dict, "pages.docsIndex.feat1Body"), num: "01" },
          { title: t(dict, "pages.docsIndex.feat2Title"), body: t(dict, "pages.docsIndex.feat2Body"), num: "02" },
          { title: t(dict, "pages.docsIndex.feat3Title"), body: t(dict, "pages.docsIndex.feat3Body"), num: "03" },
        ].map((feat) => (
          <div key={feat.num} className="rounded-xl border border-border bg-card p-5">
            <p className="font-mono text-xs text-foreground-subtle mb-2">{feat.num}</p>
            <p className="font-body font-semibold text-sm text-foreground mb-1">{feat.title}</p>
            <p className="font-body text-xs text-foreground-muted leading-relaxed">{feat.body}</p>
          </div>
        ))}
      </div>

      {/* Quick start */}
      <div>
        <h2 className="font-display font-bold text-2xl text-foreground mb-2">
          {t(dict, "pages.docsIndex.quickTitle")}
        </h2>
        <p className="font-body text-sm text-foreground-muted mb-4">{t(dict, "pages.docsIndex.startDesc")}</p>

        <CodeBlock
          language="bash"
          code={`${codeComment}
pnpm add @polyui/react @polyui/core

# pnpm dlx shadcn@latest add button -c packages/react`}
        />
      </div>

      {/* Navigation cards */}
      <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border">
        <Link
          href={`/${lang}/docs/installation`}
          className="group rounded-xl border border-border bg-card p-5 hover:border-primary/40 transition-colors"
        >
          <p className="font-body font-semibold text-sm text-foreground mb-1 group-hover:text-primary transition-colors">
            {t(dict, "pages.docsIndex.goInstall")}
          </p>
          <p className="font-body text-xs text-foreground-muted">{t(dict, "pages.docsIndex.goInstallSub")}</p>
        </Link>
        <Link
          href={`/${lang}/docs/components/button`}
          className="group rounded-xl border border-border bg-card p-5 hover:border-primary/40 transition-colors"
        >
          <p className="font-body font-semibold text-sm text-foreground mb-1 group-hover:text-primary transition-colors">
            {t(dict, "pages.docsIndex.browseComponents")}
          </p>
          <p className="font-body text-xs text-foreground-muted">{t(dict, "pages.docsIndex.browseComponentsSub")}</p>
        </Link>
      </div>
    </div>
  )
}
