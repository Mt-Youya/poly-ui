import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { calendarDemos } from "@/demos/calendar"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function CalendarPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">{t(dict, "categories.form")}</p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          {t(dict, "pages.calendar.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">
          {t(dict, "pages.calendar.description")}
        </p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add calendar -c packages/react" />
      </section>

      {calendarDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">
          {t(dict, "pages.calendar.sections.props")}
        </h2>
        <PropsTable
          props={[
            {
              name: "mode",
              type: '"single" | "multiple" | "range"',
              description: t(dict, "pages.calendar.props.mode"),
            },
            {
              name: "selected",
              type: "Date | Date[] | DateRange | undefined",
              description: t(dict, "pages.calendar.props.selected"),
            },
            {
              name: "onSelect",
              type: "(date: ...) => void",
              description: t(dict, "pages.calendar.props.onSelect"),
            },
            {
              name: "showOutsideDays",
              type: "boolean",
              default: "true",
              description: t(dict, "pages.calendar.props.showOutsideDays"),
            },
            {
              name: "captionLayout",
              type: '"label" | "dropdown" | "dropdown-months" | "dropdown-years"',
              default: '"label"',
              description: t(dict, "pages.calendar.props.captionLayout"),
            },
            {
              name: "locale",
              type: "Locale",
              description: t(dict, "pages.calendar.props.locale"),
            },
            {
              name: "numberOfMonths",
              type: "number",
              default: "1",
              description: t(dict, "pages.calendar.props.numberOfMonths"),
            },
          ]}
        />
      </section>
    </div>
  )
}
