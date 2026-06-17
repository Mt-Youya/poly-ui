import { type Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { alertDialogDemos } from "@/demos/alert-dialog"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function AlertDialogPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="text-xs font-medium text-foreground-subtle uppercase tracking-widest mb-2">
          {t(dict, "categories.overlay")}
        </p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.alertDialog.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.alertDialog.description")}</p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add alert-dialog" />
      </section>

      {alertDialogDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.alertDialog.propsTitle")}</h2>
        <PropsTable
          props={[
            {
              name: "AlertDialogContent › size",
              type: '"default" | "sm"',
              default: '"default"',
              description: t(dict, "pages.alertDialog.props.size"),
            },
            {
              name: "AlertDialogAction › variant",
              type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
              default: '"default"',
              description: t(dict, "pages.alertDialog.props.actionVariant"),
            },
            {
              name: "AlertDialogCancel › variant",
              type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
              default: '"outline"',
              description: t(dict, "pages.alertDialog.props.cancelVariant"),
            },
          ]}
        />
      </section>
    </div>
  )
}
