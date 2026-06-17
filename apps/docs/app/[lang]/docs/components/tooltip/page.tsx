import type { Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { tooltipDemos } from "@/demos/tooltip"
import { getDocsDict, t } from "@/lib/docs-i18n"

export default async function TooltipPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  const installCode = `npx polyui add tooltip`

  const setupCode = `// layout.tsx (Next.js) or App.tsx
import { TooltipProvider } from "@polyui/react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <TooltipProvider>
          {children}
        </TooltipProvider>
      </body>
    </html>
  );
}`

  const tooltipProps = [
    {
      name: "delayDuration",
      type: "number",
      default: "700",
      description: t(dict, "pages.tooltip.propDelayDurationDesc"),
    },
  ]

  const contentProps = [
    {
      name: "side",
      type: `"top" | "right" | "bottom" | "left"`,
      default: `"top"`,
      description: t(dict, "pages.tooltip.propSideDesc"),
    },
    {
      name: "sideOffset",
      type: "number",
      default: "4",
      description: t(dict, "pages.tooltip.propSideOffsetDesc"),
    },
  ]

  const providerProps = [
    {
      name: "delayDuration",
      type: "number",
      default: "700",
      description: t(dict, "pages.tooltip.propProviderDelayDesc"),
    },
    {
      name: "skipDelayDuration",
      type: "number",
      default: "300",
      description: t(dict, "pages.tooltip.propSkipDelayDesc"),
    },
  ]

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.tooltip.title")}</h1>
        <p className="mt-3 text-muted-foreground text-lg">{t(dict, "pages.tooltip.description")}</p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code={installCode} />
      </section>

      <div className="rounded-lg border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30 p-4">
        <p className="text-sm font-medium text-amber-800 dark:text-amber-200 mb-2">
          {t(dict, "pages.tooltip.providerWarningTitle")}
        </p>
        <p className="text-sm text-amber-700 dark:text-amber-300 mb-3">
          {t(dict, "pages.tooltip.providerWarningBody")}
        </p>
        <CodeBlock language="tsx" code={setupCode} />
      </div>

      {tooltipDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      <div>
        <h2 className="text-xl font-semibold mb-3">{t(dict, "pages.tooltip.tooltipPropsTitle")}</h2>
        <PropsTable props={tooltipProps} />
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-3">{t(dict, "pages.tooltip.contentPropsTitle")}</h2>
        <PropsTable props={contentProps} />
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-3">{t(dict, "pages.tooltip.providerPropsTitle")}</h2>
        <PropsTable props={providerProps} />
      </div>
    </div>
  )
}
