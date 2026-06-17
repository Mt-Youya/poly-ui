import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { comboboxDemos } from "@/demos/combobox"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function ComboboxPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">{t(dict, "categories.form")}</p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          {t(dict, "pages.combobox.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">
          {t(dict, "pages.combobox.description")}
        </p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add combobox -c packages/react" />
      </section>

      {comboboxDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.props")}</h2>
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mb-2">Combobox</h3>
        <PropsTable
          props={[
            {
              name: "value",
              type: "string | string[]",
              description: t(dict, "pages.combobox.props.value"),
            },
            {
              name: "onValueChange",
              type: "(value: string | string[]) => void",
              description: t(dict, "pages.combobox.props.onValueChange"),
            },
            {
              name: "multiple",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.combobox.props.multiple"),
            },
          ]}
        />
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">ComboboxInput</h3>
        <PropsTable
          props={[
            {
              name: "showTrigger",
              type: "boolean",
              default: "true",
              description: t(dict, "pages.combobox.props.showTrigger"),
            },
            {
              name: "showClear",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.combobox.props.showClear"),
            },
            {
              name: "placeholder",
              type: "string",
              description: t(dict, "pages.combobox.props.placeholder"),
            },
          ]}
        />
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">
          ComboboxContent
        </h3>
        <PropsTable
          props={[
            {
              name: "side",
              type: '"top" | "bottom" | "left" | "right"',
              default: '"bottom"',
              description: t(dict, "pages.combobox.props.side"),
            },
            {
              name: "sideOffset",
              type: "number",
              default: "6",
              description: t(dict, "pages.combobox.props.sideOffset"),
            },
            {
              name: "align",
              type: '"start" | "center" | "end"',
              default: '"start"',
              description: t(dict, "pages.combobox.props.align"),
            },
          ]}
        />
      </section>
    </div>
  )
}
