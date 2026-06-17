import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { progressDemos } from "@/demos/progress"

export default async function ProgressPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.progress.title")}</h1>
        <p className="mt-3 text-muted-foreground text-lg">{t(dict, "pages.progress.description")}</p>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add progress" />
      </div>

      {progressDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      <div>
        <h2 className="text-xl font-semibold mb-3">{t(dict, "sections.props")}</h2>
        <PropsTable
          props={[
            {
              name: "value",
              type: "number",
              default: "0",
              description: t(dict, "pages.progress.props.value"),
            },
            {
              name: "max",
              type: "number",
              default: "100",
              description: t(dict, "pages.progress.props.max"),
            },
            {
              name: "className",
              type: "string",
              default: "—",
              description: t(dict, "pages.progress.props.className"),
            },
          ]}
        />
      </div>
    </div>
  )
}
