import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { commandDemos } from "@/demos/command"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function CommandPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">
          {t(dict, "categories.navigation")}
        </p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          {t(dict, "pages.command.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">
          {t(dict, "pages.command.description")}
        </p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add command -c packages/react" />
      </section>

      {/* Demos */}
      {commandDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.props")}</h2>
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mb-2">CommandDialog</h3>
        <PropsTable
          props={[
            {
              name: "open",
              type: "boolean",
              description: t(dict, "pages.command.props.open"),
            },
            {
              name: "onOpenChange",
              type: "(open: boolean) => void",
              description: t(dict, "pages.command.props.onOpenChange"),
            },
            {
              name: "title",
              type: "string",
              default: '"Command Palette"',
              description: t(dict, "pages.command.props.title"),
            },
            {
              name: "description",
              type: "string",
              default: '"Search for a command to run..."',
              description: t(dict, "pages.command.props.dialogDescription"),
            },
          ]}
        />
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">CommandItem</h3>
        <PropsTable
          props={[
            {
              name: "onSelect",
              type: "(value: string) => void",
              description: t(dict, "pages.command.props.onSelect"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.command.props.disabled"),
            },
            {
              name: "value",
              type: "string",
              description: t(dict, "pages.command.props.value"),
            },
          ]}
        />
      </section>
    </div>
  )
}
