import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { collapsibleDemos } from "@/demos/collapsible"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function CollapsiblePage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">
          {t(dict, "pages.collapsible.eyebrow")}
        </p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          Collapsible {t(dict, "pages.collapsible.titleSuffix")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">
          {t(dict, "pages.collapsible.description")}
        </p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add collapsible -c packages/react" />
      </section>

      {/* Demos */}
      {collapsibleDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">Props</h2>
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mb-2">Collapsible</h3>
        <PropsTable
          props={[
            {
              name: "open",
              type: "boolean",
              description: t(dict, "pages.collapsible.props.open"),
            },
            {
              name: "onOpenChange",
              type: "(open: boolean) => void",
              description: t(dict, "pages.collapsible.props.onOpenChange"),
            },
            {
              name: "defaultOpen",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.collapsible.props.defaultOpen"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.collapsible.props.disabled"),
            },
          ]}
        />
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">
          CollapsibleContent
        </h3>
        <PropsTable
          props={[
            {
              name: "className",
              type: "string",
              description: t(dict, "pages.collapsible.props.className"),
            },
          ]}
        />
      </section>
    </div>
  )
}
