import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { textareaDemos } from "@/demos/textarea"

export default async function TextareaPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* ── Header ─────────────────────────────────────────────── */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.textarea.title")}</h1>
        <p className="mt-3 text-muted-foreground text-lg">{t(dict, "pages.textarea.description")}</p>
      </div>

      {/* ── Installation ───────────────────────────────────────── */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add textarea" />
      </section>

      {/* ── Demos（每个 Preview 下面紧跟对应代码）──────────────── */}
      {textareaDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* ── Props ──────────────────────────────────────────────── */}
      <div>
        <h2 className="text-xl font-semibold mb-3">{t(dict, "sections.props")}</h2>
        <PropsTable
          props={[
            {
              name: "placeholder",
              type: "string",
              default: "—",
              description: t(dict, "pages.textarea.props.placeholder"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.textarea.props.disabled"),
            },
            {
              name: "rows",
              type: "number",
              default: "5",
              description: t(dict, "pages.textarea.props.rows"),
            },
            {
              name: "value",
              type: "string",
              default: "—",
              description: t(dict, "pages.textarea.props.value"),
            },
            {
              name: "onChange",
              type: "(e: React.ChangeEvent<HTMLTextAreaElement>) => void",
              default: "—",
              description: t(dict, "pages.textarea.props.onChange"),
            },
          ]}
        />
      </div>
    </div>
  )
}
