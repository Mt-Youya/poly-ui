import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { popoverDemos } from "@/demos/popover"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function PopoverPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="text-xs font-medium text-foreground-subtle uppercase tracking-widest mb-2">
          {t(dict, "categories.overlay")}
        </p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.popover.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.popover.description")}</p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add popover" />
      </section>

      {/* Demos */}
      {popoverDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.props")}</h2>
        <PropsTable
          props={[
            {
              name: "PopoverContent › side",
              type: '"top" | "right" | "bottom" | "left"',
              default: '"bottom"',
              description: t(dict, "pages.popover.props.side"),
            },
            {
              name: "PopoverContent › align",
              type: '"start" | "center" | "end"',
              default: '"center"',
              description: t(dict, "pages.popover.props.align"),
            },
            {
              name: "PopoverContent › sideOffset",
              type: "number",
              default: "4",
              description: t(dict, "pages.popover.props.sideOffset"),
            },
            {
              name: "PopoverContent › alignOffset",
              type: "number",
              default: "0",
              description: t(dict, "pages.popover.props.alignOffset"),
            },
          ]}
        />
      </section>
    </div>
  )
}
