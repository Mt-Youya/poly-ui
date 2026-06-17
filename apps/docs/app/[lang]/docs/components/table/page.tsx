import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { tableDemos } from "@/demos/table"
import { getDocsDict, t } from "@/lib/docs-i18n"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function TablePage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">{t(dict, "categories.data")}</p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          {t(dict, "pages.table.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">{t(dict, "pages.table.description")}</p>
      </div>

      {tableDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add table -c packages/react" />
      </section>

      {/* Props */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">Props</h2>
        <p className="text-sm text-muted-foreground">{t(dict, "pages.table.propsNote")}</p>
        <PropsTable
          props={[
            {
              name: "className",
              type: "string",
              description: t(dict, "pages.table.props.className"),
            },
          ]}
        />
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">
          {t(dict, "pages.table.subComponents")}
        </h3>
        <PropsTable
          props={[
            { name: "Table", type: 'React.ComponentProps<"table">', description: t(dict, "pages.table.props.table") },
            {
              name: "TableHeader",
              type: 'React.ComponentProps<"thead">',
              description: t(dict, "pages.table.props.tableHeader"),
            },
            {
              name: "TableBody",
              type: 'React.ComponentProps<"tbody">',
              description: t(dict, "pages.table.props.tableBody"),
            },
            {
              name: "TableFooter",
              type: 'React.ComponentProps<"tfoot">',
              description: t(dict, "pages.table.props.tableFooter"),
            },
            {
              name: "TableRow",
              type: 'React.ComponentProps<"tr">',
              description: t(dict, "pages.table.props.tableRow"),
            },
            {
              name: "TableHead",
              type: 'React.ComponentProps<"th">',
              description: t(dict, "pages.table.props.tableHead"),
            },
            {
              name: "TableCell",
              type: 'React.ComponentProps<"td">',
              description: t(dict, "pages.table.props.tableCell"),
            },
            {
              name: "TableCaption",
              type: 'React.ComponentProps<"caption">',
              description: t(dict, "pages.table.props.tableCaption"),
            },
          ]}
        />
      </section>
    </div>
  )
}
