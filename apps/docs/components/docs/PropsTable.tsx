"use client"

import { getDocsDict, t } from "@/lib/docs-i18n"
import type { Lang } from "@/lib/i18n"

interface Prop {
  name: string
  type: string
  default?: string
  description: string
  required?: boolean
}

interface PropsTableProps {
  props: Prop[]
  lang?: Lang
}

export function PropsTable({ props, lang = "zh" }: PropsTableProps) {
  const dict = getDocsDict(lang)

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted">
            <th className="px-4 py-2.5 text-left font-mono text-xs text-foreground-subtle font-medium">
              {t(dict, "propsTable.prop")}
            </th>
            <th className="px-4 py-2.5 text-left font-mono text-xs text-foreground-subtle font-medium">
              {t(dict, "propsTable.type")}
            </th>
            <th className="px-4 py-2.5 text-left font-mono text-xs text-foreground-subtle font-medium">
              {t(dict, "propsTable.default")}
            </th>
            <th className="px-4 py-2.5 text-left font-mono text-xs text-foreground-subtle font-medium">
              {t(dict, "propsTable.description")}
            </th>
          </tr>
        </thead>
        <tbody>
          {props.map((prop, i) => (
            <tr key={prop.name} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
              <td className="px-4 py-2.5">
                <code className="font-mono text-xs text-primary">
                  {prop.name}
                  {prop.required && <span className="text-destructive ml-0.5">*</span>}
                </code>
              </td>
              <td className="px-4 py-2.5">
                <code className="font-mono text-xs text-foreground-muted">{prop.type}</code>
              </td>
              <td className="px-4 py-2.5">
                <code className="font-mono text-xs text-foreground-subtle">{prop.default ?? "—"}</code>
              </td>
              <td className="px-4 py-2.5 font-body text-xs text-foreground-muted leading-relaxed">
                {prop.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
