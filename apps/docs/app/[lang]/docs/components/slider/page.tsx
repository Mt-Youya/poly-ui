import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { sliderDemos } from "@/demos/slider"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function SliderPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">{t(dict, "categories.form")}</p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.slider.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.slider.description")}</p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add slider" />
      </section>

      {sliderDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.slider.propsTitle")}</h2>
        <PropsTable
          props={[
            {
              name: "defaultValue",
              type: "number[]",
              default: "[min, max]",
              description: t(dict, "pages.slider.props.defaultValue"),
            },
            {
              name: "value",
              type: "number[]",
              default: "—",
              description: t(dict, "pages.slider.props.value"),
            },
            {
              name: "onValueChange",
              type: "(value: number[]) => void",
              default: "—",
              description: t(dict, "pages.slider.props.onValueChange"),
            },
            {
              name: "min",
              type: "number",
              default: "0",
              description: t(dict, "pages.slider.props.min"),
            },
            {
              name: "max",
              type: "number",
              default: "100",
              description: t(dict, "pages.slider.props.max"),
            },
            {
              name: "step",
              type: "number",
              default: "1",
              description: t(dict, "pages.slider.props.step"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.slider.props.disabled"),
            },
            {
              name: "orientation",
              type: '"horizontal" | "vertical"',
              default: '"horizontal"',
              description: t(dict, "pages.slider.props.orientation"),
            },
            {
              name: "className",
              type: "string",
              default: "—",
              description: t(dict, "pages.slider.props.className"),
            },
          ]}
        />
      </section>
    </div>
  )
}
