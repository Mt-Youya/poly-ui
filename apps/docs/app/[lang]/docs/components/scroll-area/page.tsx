import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { scrollAreaDemos } from "@/demos/scroll-area"
import { getDocsDict, t } from "@/lib/docs-i18n"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function ScrollAreaPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">
          {t(dict, "pages.scrollArea.category")}
        </p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          ScrollArea {t(dict, "pages.scrollArea.titleSuffix")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">
          {t(dict, "pages.scrollArea.description")}
        </p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add scroll-area -c packages/react" />
      </section>

      {/* Demos */}
      {scrollAreaDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">Props</h2>
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mb-2">ScrollArea</h3>
        <PropsTable
          props={[
            {
              name: "className",
              type: "string",
              description: t(dict, "pages.scrollArea.props.className"),
            },
            {
              name: "children",
              type: "React.ReactNode",
              description: t(dict, "pages.scrollArea.props.children"),
            },
          ]}
        />
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">ScrollBar</h3>
        <PropsTable
          props={[
            {
              name: "orientation",
              type: '"vertical" | "horizontal"',
              default: '"vertical"',
              description: t(dict, "pages.scrollArea.props.orientation"),
            },
          ]}
        />
      </section>
    </div>
  )
}
