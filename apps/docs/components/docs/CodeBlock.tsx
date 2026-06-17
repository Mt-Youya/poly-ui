import { cn } from "@polyui/core/lib/utils"
import { highlight } from "@/lib/highlight"
import { CopyButton } from "./CopyButton"
import { FrameworkCodeClient } from "./FrameworkCodeClient"

/* ── CodeBlock (Server Component) ───────────────────────────────── */

interface CodeBlockProps {
  code: string
  language?: string
  className?: string
}

export async function CodeBlock({ code, language = "tsx", className }: CodeBlockProps) {
  const html = await highlight(code.trim(), language)

  return (
    <div className={cn("rounded-xl overflow-hidden border border-border", className)}>
      <div
        className="flex items-center justify-between px-4 py-2 border-b border-[#30363d]"
        style={{ background: "#1c2128" }}
      >
        <span className="font-mono text-xs" style={{ color: "#768390" }}>
          {language}
        </span>
        <CopyButton code={code.trim()} />
      </div>
      <div
        className="[&>pre]:!m-0 [&>pre]:!rounded-none [&>pre]:overflow-x-auto [&>pre]:p-4 [&>pre]:text-sm [&>pre]:leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

/* ── FrameworkCode (Server Component) ───────────────────────────── */

type Framework = "React" | "Vue" | "Svelte" | "Solid"

const langMap: Record<Framework, string> = {
  React: "tsx",
  Vue: "tsx", // Vue tab 展示的是 .vue.tsx（Vue TSX），不是 SFC，用 tsx 高亮
  Svelte: "svelte",
  Solid: "tsx",
}

interface FrameworkCodeProps {
  codes: Partial<Record<Framework, string>>
  defaultFramework?: Framework
  className?: string
}

export async function FrameworkCode({ codes, defaultFramework = "React", className }: FrameworkCodeProps) {
  const frameworks = Object.keys(codes) as Framework[]
  const first = frameworks.includes(defaultFramework) ? defaultFramework : frameworks[0]

  const rendered: Record<string, string> = {}
  for (const fw of frameworks) {
    rendered[fw] = await highlight(codes[fw]!.trim(), langMap[fw] ?? "tsx")
  }

  return (
    <FrameworkCodeClient
      rendered={rendered}
      rawCodes={codes as Record<string, string>}
      frameworks={frameworks}
      defaultFramework={first}
      className={className}
    />
  )
}
