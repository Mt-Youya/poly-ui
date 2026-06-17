import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { toggleDemos } from "@/demos/toggle"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function TogglePage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">{t(dict, "categories.form")}</p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          {t(dict, "pages.toggle.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">{t(dict, "pages.toggle.description")}</p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add toggle -c packages/react" />
      </section>

      {/* Demos */}
      {toggleDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">Props</h2>
        <PropsTable
          props={[
            {
              name: "variant",
              type: '"default" | "outline"',
              default: '"default"',
              description: t(dict, "pages.toggle.props.variant"),
            },
            {
              name: "size",
              type: '"default" | "sm" | "lg"',
              default: '"default"',
              description: t(dict, "pages.toggle.props.size"),
            },
            {
              name: "pressed",
              type: "boolean",
              description: t(dict, "pages.toggle.props.pressed"),
            },
            {
              name: "onPressedChange",
              type: "(pressed: boolean) => void",
              description: t(dict, "pages.toggle.props.onPressedChange"),
            },
            {
              name: "defaultPressed",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.toggle.props.defaultPressed"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.toggle.props.disabled"),
            },
          ]}
        />
      </section>
    </div>
  )
}
