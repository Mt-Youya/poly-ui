import type { DemoConfig } from "@/types/demo"
import type { DocsDict } from "@/lib/docs-i18n"
import { t } from "@/lib/docs-i18n"
import { Preview } from "./Preview"
import { FrameworkCode } from "./CodeBlock"

interface DemoSectionProps {
  demo: DemoConfig
  dict: DocsDict
}

/**
 * 将 Preview（实时渲染）和 FrameworkCode（代码展示）配对放在同一 section，
 * 用户看到某个效果后代码就在正下方，不需要上下滚动查找。
 */
export function DemoSection({ demo, dict }: DemoSectionProps) {
  const { component: Demo, id, title, descriptionKey, code } = demo

  // 约定式查找：demos.sectionTitles.${id}，找不到回退英文 title
  const titleKey = `demos.sectionTitles.${id}`
  const translated = t(dict, titleKey)
  const displayTitle = translated === titleKey ? title : translated

  // 过滤掉值为空的框架，只展示有代码的 tab
  const filteredCode = Object.fromEntries(Object.entries(code).filter(([, v]) => Boolean(v))) as DemoConfig["code"]

  const hasCode = Object.keys(filteredCode).length > 0

  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-xl font-semibold">{displayTitle}</h2>
        {descriptionKey && <p className="mt-1 text-sm text-muted-foreground">{t(dict, descriptionKey)}</p>}
      </div>

      <Preview>
        <Demo />
      </Preview>

      {hasCode && <FrameworkCode codes={filteredCode} />}
    </section>
  )
}
