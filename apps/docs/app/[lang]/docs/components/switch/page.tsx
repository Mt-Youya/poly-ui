import type { Lang } from "@/lib/i18n"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { switchDemos } from "@/demos/switch"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function SwitchPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* ── Header ─────────────────────────────────────────────── */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.switch.title")}</h1>
        <p className="mt-3 text-muted-foreground text-lg">{t(dict, "pages.switch.description")}</p>
      </div>

      {/* ── Installation ───────────────────────────────────────── */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add switch" />
      </section>

      {/* ── Demos（每个 Preview 下面紧跟对应代码）──────────────── */}
      {switchDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* ── Props ──────────────────────────────────────────────── */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.props")}</h2>
        <PropsTable
          props={[
            {
              name: "checked",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.switch.props.checked"),
            },
            {
              name: "onCheckedChange",
              type: "(checked: boolean) => void",
              default: "—",
              description: t(dict, "pages.switch.props.onCheckedChange"),
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.switch.props.disabled"),
            },
          ]}
        />
      </section>
    </div>
  )
}
