import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { cardDemos } from "@/demos/card"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function CardPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="text-xs font-medium text-foreground-subtle uppercase tracking-widest mb-2">
          {t(dict, "categories.base")}
        </p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.card.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.card.description")}</p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add card" />
      </section>

      {cardDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.props")}</h2>
        <PropsTable
          props={[
            {
              name: "Card · className",
              type: "string",
              default: "—",
              description: t(dict, "pages.card.props.cardClassName"),
            },
            {
              name: "CardHeader · className",
              type: "string",
              default: "—",
              description: t(dict, "pages.card.props.cardHeaderClassName"),
            },
            {
              name: "CardTitle · as",
              type: '"h1" | "h2" | "h3" | "h4" | "h5" | "h6"',
              default: '"h3"',
              description: t(dict, "pages.card.props.cardTitleAs"),
            },
            {
              name: "CardDescription · className",
              type: "string",
              default: "—",
              description: t(dict, "pages.card.props.cardDescriptionClassName"),
            },
            {
              name: "CardContent · className",
              type: "string",
              default: "—",
              description: t(dict, "pages.card.props.cardContentClassName"),
            },
            {
              name: "CardFooter · className",
              type: "string",
              default: "—",
              description: t(dict, "pages.card.props.cardFooterClassName"),
            },
          ]}
        />
      </section>
    </div>
  )
}
