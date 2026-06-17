import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { buttonDemos } from "@/demos/button"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function ButtonPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* ── Header ─────────────────────────────────────────────── */}
      <div>
        <p className="text-xs font-medium text-foreground-subtle uppercase tracking-widest mb-2">
          {t(dict, "categories.base")}
        </p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.button.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.button.description")}</p>
      </div>

      {/* ── Installation ───────────────────────────────────────── */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add button" />
      </section>

      {/* ── Demos（每个 Preview 下面紧跟对应代码）──────────────── */}
      {buttonDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* ── Props ──────────────────────────────────────────────── */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.props")}</h2>
        <PropsTable
          props={[
            {
              name: "variant",
              type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
              default: '"default"',
              description: t(dict, "pages.button.props.variant"),
            },
            {
              name: "size",
              type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"',
              default: '"default"',
              description: t(dict, "pages.button.props.size"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.button.props.disabled"),
            },
            {
              name: "asChild",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.button.props.asChild"),
            },
          ]}
        />
      </section>
    </div>
  )
}
