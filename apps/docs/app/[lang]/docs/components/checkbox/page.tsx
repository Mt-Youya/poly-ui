import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { checkboxDemos } from "@/demos/checkbox"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function CheckboxPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* ── Header ─────────────────────────────────────────────── */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.checkbox.title")}</h1>
        <p className="mt-3 text-muted-foreground text-lg">{t(dict, "pages.checkbox.description")}</p>
      </div>

      {/* ── Installation ───────────────────────────────────────── */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add checkbox" />
      </section>

      {/* ── Demos（每个 Preview 下面紧跟对应代码）──────────────── */}
      {checkboxDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* ── Props ──────────────────────────────────────────────── */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.props")}</h2>
        <PropsTable
          props={[
            {
              name: "checked",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.checkbox.props.checked"),
            },
            {
              name: "onCheckedChange",
              type: "(checked: boolean) => void",
              default: "—",
              description: t(dict, "pages.checkbox.props.onCheckedChange"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.checkbox.props.disabled"),
            },
            {
              name: "indeterminate",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.checkbox.props.indeterminate"),
            },
          ]}
        />
      </section>
    </div>
  )
}
