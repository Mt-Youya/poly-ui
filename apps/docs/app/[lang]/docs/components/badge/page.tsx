import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { badgeDemos } from "@/demos/badge"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function BadgePage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">{t(dict, "categories.base")}</p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.badge.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.badge.description")}</p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add badge" />
      </section>

      {badgeDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.badge.propsTitle")}</h2>
        <PropsTable
          props={[
            {
              name: "variant",
              type: '"default" | "secondary" | "outline" | "destructive"',
              default: '"default"',
              description: t(dict, "pages.badge.props.variant"),
            },
            {
              name: "className",
              type: "string",
              default: "—",
              description: t(dict, "pages.badge.props.className"),
            },
          ]}
        />
      </section>
    </div>
  )
}
