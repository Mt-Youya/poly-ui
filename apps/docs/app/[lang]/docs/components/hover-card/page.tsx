import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { hoverCardDemos } from "@/demos/hover-card"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function HoverCardPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">{t(dict, "categories.overlay")}</p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          {t(dict, "pages.hoverCard.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">
          {t(dict, "pages.hoverCard.description")}
        </p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add hover-card -c packages/react" />
      </section>

      {hoverCardDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.props")}</h2>
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mb-2">HoverCardContent</h3>
        <PropsTable
          props={[
            {
              name: "side",
              type: '"top" | "right" | "bottom" | "left"',
              default: '"bottom"',
              description: t(dict, "pages.hoverCard.props.side"),
            },
            {
              name: "sideOffset",
              type: "number",
              default: "4",
              description: t(dict, "pages.hoverCard.props.sideOffset"),
            },
            {
              name: "align",
              type: '"start" | "center" | "end"',
              default: '"center"',
              description: t(dict, "pages.hoverCard.props.align"),
            },
            {
              name: "alignOffset",
              type: "number",
              default: "4",
              description: t(dict, "pages.hoverCard.props.alignOffset"),
            },
            {
              name: "className",
              type: "string",
              description: t(dict, "pages.hoverCard.props.className"),
            },
          ]}
        />
      </section>
    </div>
  )
}
