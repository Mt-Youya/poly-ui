import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { tabsDemos } from "@/demos/tabs"
import { getDocsDict, t } from "@/lib/docs-i18n"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function TabsPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">
          {t(dict, "categories.navigation")}
        </p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          {t(dict, "pages.tabs.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">{t(dict, "pages.tabs.description")}</p>
      </div>

      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add tabs -c packages/react" />
      </section>

      {tabsDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.props")}</h2>

        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mb-2">Tabs</h3>
        <PropsTable
          props={[
            {
              name: "defaultValue",
              type: "string",
              description: t(dict, "pages.tabs.props.defaultValue"),
            },
            { name: "value", type: "string", description: t(dict, "pages.tabs.props.value") },
            {
              name: "onValueChange",
              type: "(value: string) => void",
              description: t(dict, "pages.tabs.props.onValueChange"),
            },
            {
              name: "orientation",
              type: '"horizontal" | "vertical"',
              default: '"horizontal"',
              description: t(dict, "pages.tabs.props.orientation"),
            },
          ]}
        />

        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">TabsTrigger</h3>
        <PropsTable
          props={[
            {
              name: "value",
              type: "string",
              required: true,
              description: t(dict, "pages.tabs.props.triggerValue"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.tabs.props.disabled"),
            },
          ]}
        />

        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">TabsContent</h3>
        <PropsTable
          props={[
            {
              name: "value",
              type: "string",
              required: true,
              description: t(dict, "pages.tabs.props.contentValue"),
            },
            {
              name: "forceMount",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.tabs.props.forceMount"),
            },
          ]}
        />
      </section>
    </div>
  )
}
