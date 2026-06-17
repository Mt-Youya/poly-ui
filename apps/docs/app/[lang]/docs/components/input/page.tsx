import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { inputDemos } from "@/demos/input"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function InputPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* ── Header ─────────────────────────────────────────────── */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.input.title")}</h1>
        <p className="mt-3 text-muted-foreground text-lg">{t(dict, "pages.input.description")}</p>
      </div>

      {/* ── Installation ───────────────────────────────────────── */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add input" />
      </section>

      {/* ── Demos（每个 Preview 下面紧跟对应代码）──────────────── */}
      {inputDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* ── Props ──────────────────────────────────────────────── */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.props")}</h2>
        <PropsTable
          props={[
            {
              name: "type",
              type: `"text" | "email" | "password" | "number" | "search" | "tel" | "url"`,
              default: `"text"`,
              description: t(dict, "pages.input.props.type.description"),
            },
            {
              name: "placeholder",
              type: "string",
              default: "—",
              description: t(dict, "pages.input.props.placeholder.description"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.input.props.disabled.description"),
            },
            {
              name: "aria-invalid",
              type: `"true" | "false" | boolean`,
              default: "false",
              description: t(dict, "pages.input.props.ariaInvalid.description"),
            },
            {
              name: "value",
              type: "string",
              default: "—",
              description: t(dict, "pages.input.props.value.description"),
            },
            {
              name: "onChange",
              type: "(e: React.ChangeEvent<HTMLInputElement>) => void",
              default: "—",
              description: t(dict, "pages.input.props.onChange.description"),
            },
          ]}
        />
      </section>
    </div>
  )
}
