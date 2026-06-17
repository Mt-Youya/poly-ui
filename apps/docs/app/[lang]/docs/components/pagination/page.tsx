import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { paginationDemos } from "@/demos/pagination"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function PaginationPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  const previousLabel = t(dict, "pages.pagination.example.previousLabel")
  const nextLabel = t(dict, "pages.pagination.example.nextLabel")

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="text-xs font-medium text-foreground-subtle uppercase tracking-widest mb-2">
          {t(dict, "categories.navigation")}
        </p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.pagination.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.pagination.description")}</p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add pagination" />
      </section>

      {/* Demos */}
      {paginationDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Custom text */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.pagination.customTextTitle")}</h2>
        <p className="text-sm text-muted-foreground">{t(dict, "pages.pagination.customTextDescription")}</p>
        <CodeBlock
          language="tsx"
          code={`<PaginationPrevious href="#" text="${previousLabel}" />
<PaginationNext href="#" text="${nextLabel}" />`}
        />
      </section>

      {/* Props */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.pagination.propsTitle")}</h2>
        <PropsTable
          props={[
            {
              name: "PaginationLink › isActive",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.pagination.props.isActive"),
            },
            {
              name: "PaginationLink › size",
              type: '"default" | "sm" | "lg" | "icon"',
              default: '"icon"',
              description: t(dict, "pages.pagination.props.size"),
            },
            {
              name: "PaginationPrevious › text",
              type: "string",
              default: '"Previous"',
              description: t(dict, "pages.pagination.props.previousText"),
            },
            {
              name: "PaginationNext › text",
              type: "string",
              default: '"Next"',
              description: t(dict, "pages.pagination.props.nextText"),
            },
          ]}
        />
      </section>
    </div>
  )
}
