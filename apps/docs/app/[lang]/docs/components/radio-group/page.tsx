import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { radioGroupDemos } from "@/demos/radio-group"
import { getDocsDict, t } from "@/lib/docs-i18n"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function RadioGroupPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">{t(dict, "categories.form")}</p>
        <h1 className="text-3xl font-bold tracking-tight">RadioGroup {t(dict, "pages.radioGroup.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.radioGroup.description")}</p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add radio-group" />
      </section>

      {radioGroupDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.radioGroup.propsHeading")}</h2>
        <PropsTable
          props={[
            {
              name: "value",
              type: "string",
              default: "—",
              description: t(dict, "pages.radioGroup.props.value"),
            },
            {
              name: "defaultValue",
              type: "string",
              default: "—",
              description: t(dict, "pages.radioGroup.props.defaultValue"),
            },
            {
              name: "onValueChange",
              type: "(value: string) => void",
              default: "—",
              description: t(dict, "pages.radioGroup.props.onValueChange"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.radioGroup.props.disabled"),
            },
            {
              name: "className",
              type: "string",
              default: "—",
              description: t(dict, "pages.radioGroup.props.className"),
            },
          ]}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.radioGroup.propsItemHeading")}</h2>
        <PropsTable
          props={[
            {
              name: "value",
              type: "string",
              default: "—",
              description: t(dict, "pages.radioGroup.props.itemValue"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.radioGroup.props.itemDisabled"),
            },
            {
              name: "className",
              type: "string",
              default: "—",
              description: t(dict, "pages.radioGroup.props.itemClassName"),
            },
          ]}
        />
      </section>
    </div>
  )
}
