import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { carouselDemos } from "@/demos/carousel"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function CarouselPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  const titleSuffix = t(dict, "pages.carousel.titleSuffix")

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">
          {t(dict, "pages.carousel.category")}
        </p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          Carousel{titleSuffix ? ` ${titleSuffix}` : ""}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">
          {t(dict, "pages.carousel.description")}
        </p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add carousel -c packages/react" />
      </section>

      {carouselDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">Props</h2>
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mb-2">Carousel</h3>
        <PropsTable
          props={[
            {
              name: "orientation",
              type: '"horizontal" | "vertical"',
              default: '"horizontal"',
              description: t(dict, "pages.carousel.props.orientation"),
            },
            {
              name: "opts",
              type: "EmblaOptionsType",
              description: t(dict, "pages.carousel.props.opts"),
            },
            {
              name: "plugins",
              type: "EmblaPluginType[]",
              description: t(dict, "pages.carousel.props.plugins"),
            },
            {
              name: "setApi",
              type: "(api: CarouselApi) => void",
              description: t(dict, "pages.carousel.props.setApi"),
            },
          ]}
        />
      </section>
    </div>
  )
}
