import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { alertDemos } from "@/demos/alert"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function AlertPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">{t(dict, "categories.feedback")}</p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.alert.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.alert.description")}</p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add alert" />
      </section>

      {alertDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{t(dict, "sections.props")}</h2>

        <div className="space-y-2">
          <h3 className="text-base font-medium">Alert</h3>
          <PropsTable
            props={[
              {
                name: "variant",
                type: '"default" | "destructive"',
                default: '"default"',
                description: t(dict, "pages.alert.props.variantDescription"),
              },
            ]}
          />
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-medium">AlertTitle</h3>
          <PropsTable
            props={[
              {
                name: "className",
                type: "string",
                default: "—",
                description: t(dict, "pages.alert.props.alertTitleClassNameDescription"),
              },
            ]}
          />
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-medium">AlertDescription</h3>
          <PropsTable
            props={[
              {
                name: "className",
                type: "string",
                default: "—",
                description: t(dict, "pages.alert.props.alertDescriptionClassNameDescription"),
              },
            ]}
          />
        </div>
      </section>
    </div>
  )
}
