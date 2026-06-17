import type { Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { selectDemos } from "@/demos/select"
import { getDocsDict, t } from "@/lib/docs-i18n"

export default async function SelectPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  const installCode = `npx polyui add select`

  const props = [
    {
      name: "value",
      type: "string",
      default: "—",
      description: t(dict, "pages.select.prop.value.description"),
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      default: "—",
      description: t(dict, "pages.select.prop.onValueChange.description"),
    },
    {
      name: "disabled",
      type: "boolean",
      default: "false",
      description: t(dict, "pages.select.prop.disabled.description"),
    },
    {
      name: "placeholder",
      type: "string",
      default: "—",
      description: t(dict, "pages.select.prop.placeholder.description"),
    },
  ]

  const itemProps = [
    {
      name: "value",
      type: "string",
      default: "—",
      description: t(dict, "pages.select.itemProp.value.description"),
    },
    {
      name: "disabled",
      type: "boolean",
      default: "false",
      description: t(dict, "pages.select.itemProp.disabled.description"),
    },
  ]

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.select.title")}</h1>
        <p className="mt-3 text-muted-foreground text-lg">{t(dict, "pages.select.description")}</p>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code={installCode} />
      </div>

      {selectDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      <div>
        <h2 className="text-xl font-semibold mb-3">{t(dict, "pages.select.props.title")}</h2>
        <PropsTable props={props} />
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-3">{t(dict, "pages.select.itemProps.title")}</h2>
        <PropsTable props={itemProps} />
      </div>
    </div>
  )
}
