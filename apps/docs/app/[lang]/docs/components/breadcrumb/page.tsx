import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { breadcrumbDemos } from "@/demos/breadcrumb"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function BreadcrumbPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="text-xs font-medium text-foreground-subtle uppercase tracking-widest mb-2">
          {t(dict, "categories.navigation")}
        </p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.breadcrumb.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.breadcrumb.description")}</p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add breadcrumb" />
      </section>

      {breadcrumbDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.props")}</h2>
        <PropsTable
          props={[
            {
              name: "Breadcrumb",
              type: 'React.ComponentProps<"nav">',
              default: "—",
              description: t(dict, "pages.breadcrumb.props.breadcrumb"),
            },
            {
              name: "BreadcrumbLink › href",
              type: "string",
              default: "—",
              description: t(dict, "pages.breadcrumb.props.breadcrumbLinkHref"),
            },
            {
              name: "BreadcrumbPage",
              type: 'React.ComponentProps<"span">',
              default: "—",
              description: t(dict, "pages.breadcrumb.props.breadcrumbPage"),
            },
            {
              name: "BreadcrumbSeparator › children",
              type: "React.ReactNode",
              default: "ArrowRight01Icon",
              description: t(dict, "pages.breadcrumb.props.breadcrumbSeparatorChildren"),
            },
          ]}
        />
      </section>
    </div>
  )
}
