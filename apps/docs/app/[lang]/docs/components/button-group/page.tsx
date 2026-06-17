import { type Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { buttonGroupDemos } from "@/demos/button-group"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function ButtonGroupPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">{t(dict, "categories.base")}</p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          {t(dict, "pages.buttonGroup.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">
          {t(dict, "pages.buttonGroup.description")}
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add button-group" />
      </section>

      {buttonGroupDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.props")}</h2>
        <PropsTable
          props={[
            {
              name: "orientation",
              type: '"horizontal" | "vertical"',
              default: '"horizontal"',
              description: t(dict, "pages.buttonGroup.props.orientation"),
            },
            { name: "className", type: "string", description: t(dict, "pages.buttonGroup.props.className") },
          ]}
        />
      </section>
    </div>
  )
}
