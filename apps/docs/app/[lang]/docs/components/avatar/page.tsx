import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { avatarDemos } from "@/demos/avatar"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function AvatarPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">{t(dict, "categories.base")}</p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.avatar.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.avatar.description")}</p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add avatar" />
      </section>

      {avatarDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Section: Props */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{t(dict, "sections.props")}</h2>

        <div className="space-y-2">
          <h3 className="text-base font-medium">Avatar</h3>
          <PropsTable
            props={[
              {
                name: "className",
                type: "string",
                default: "—",
                description: t(dict, "pages.avatar.props.avatarClassName"),
              },
            ]}
          />
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-medium">AvatarImage</h3>
          <PropsTable
            props={[
              {
                name: "src",
                type: "string",
                default: "—",
                description: t(dict, "pages.avatar.props.avatarImageSrc"),
              },
              {
                name: "alt",
                type: "string",
                default: "—",
                description: t(dict, "pages.avatar.props.avatarImageAlt"),
              },
            ]}
          />
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-medium">AvatarFallback</h3>
          <PropsTable
            props={[
              {
                name: "delayMs",
                type: "number",
                default: "300",
                description: t(dict, "pages.avatar.props.avatarFallbackDelayMs"),
              },
            ]}
          />
        </div>
      </section>
    </div>
  )
}
