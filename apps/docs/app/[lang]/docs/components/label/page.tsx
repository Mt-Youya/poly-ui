import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { labelDemos } from "@/demos/label"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function LabelPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">{t(dict, "categories.base")}</p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.label.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.label.description")}</p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add label" />
      </section>

      {labelDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.label.propsHeading")}</h2>
        <PropsTable
          props={[
            {
              name: "htmlFor",
              type: "string",
              default: "—",
              description: t(dict, "pages.label.props.htmlFor"),
            },
            {
              name: "className",
              type: "string",
              default: "—",
              description: t(dict, "pages.label.props.className"),
            },
            {
              name: "children",
              type: "React.ReactNode",
              default: "—",
              description: t(dict, "pages.label.props.children"),
            },
          ]}
        />
      </section>
    </div>
  )
}
