import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { accordionDemos } from "@/demos/accordion"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function AccordionPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  const section1 = t(dict, "pages.accordion.example.section1")
  const content1 = t(dict, "pages.accordion.example.content1")
  const section2 = t(dict, "pages.accordion.example.section2")
  const content2 = t(dict, "pages.accordion.example.content2")

  const titleSuffix = t(dict, "pages.accordion.titleSuffix")

  return (
    <div className="space-y-10">
      {/* ── Header ─────────────────────────────────────────────── */}
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">{t(dict, "pages.accordion.category")}</p>
        <h1 className="text-3xl font-bold tracking-tight">Accordion{titleSuffix ? ` ${titleSuffix}` : ""}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.accordion.description")}</p>
      </div>

      {/* ── Installation ───────────────────────────────────────── */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add accordion" />
      </section>

      {/* ── Demos（每个 Preview 下面紧跟对应代码）──────────────── */}
      {accordionDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* ── Multiple Mode ──────────────────────────────────────── */}
      {/* <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.accordion.multipleModeTitle")}</h2>
        <p className="text-sm text-muted-foreground">{t(dict, "pages.accordion.multipleModeNote")}</p>
        <CodeBlock
          language="tsx"
          code={`<Accordion openMultiple>
  <AccordionItem value="item-1">
    <AccordionTrigger>${section1}</AccordionTrigger>
    <AccordionContent>${content1}</AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>${section2}</AccordionTrigger>
    <AccordionContent>${content2}</AccordionContent>
  </AccordionItem>
</Accordion>`}
        />
      </section> */}

      {/* ── Props ──────────────────────────────────────────────── */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.accordion.propsTitle")}</h2>
        <PropsTable
          props={[
            {
              name: "openMultiple",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.accordion.props.openMultiple"),
            },
            {
              name: "defaultValue",
              type: "string | string[]",
              default: "—",
              description: t(dict, "pages.accordion.props.defaultValue"),
            },
            {
              name: "value",
              type: "string | string[]",
              default: "—",
              description: t(dict, "pages.accordion.props.value"),
            },
            {
              name: "onValueChange",
              type: "(value: string | string[]) => void",
              default: "—",
              description: t(dict, "pages.accordion.props.onValueChange"),
            },
            {
              name: "className",
              type: "string",
              default: "—",
              description: t(dict, "pages.accordion.props.className"),
            },
          ]}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.accordion.propsItemTitle")}</h2>
        <PropsTable
          props={[
            {
              name: "value",
              type: "string",
              default: "—",
              description: t(dict, "pages.accordion.props.itemValue"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.accordion.props.disabled"),
            },
            {
              name: "className",
              type: "string",
              default: "—",
              description: t(dict, "pages.accordion.props.itemClassName"),
            },
          ]}
        />
      </section>
    </div>
  )
}
