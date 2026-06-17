import type { Dictionary } from "@/lib/i18n"

/* ── ① Problem：Before / After 对比 ───────────────────────────────
   左：四个分叉的 token 系统（"before" 面板）
   右：PolyUI 单一来源（"after" 面板）
   视觉上用 SVG 连线从四个 adapter 汇聚到 core hub
──────────────────────────────────────────────────────────────── */

const FRAGMENTS = [
  { name: "shadcn/ui", version: "React", install: "npx shadcn@latest add button" },
  { name: "shadcn-vue", version: "Vue", install: "npx shadcn-vue@latest add button" },
  { name: "shadcn-svelte", version: "Svelte", install: "npx shadcn-svelte@latest add button" },
  { name: "shadcn-solid", version: "Solid", install: "npx shadcn-solid@latest add button" },
]

const ADAPTERS = [
  { fw: "React", primitive: "Base UI" },
  { fw: "Vue", primitive: "Reka UI" },
  { fw: "Svelte", primitive: "Bits UI" },
  { fw: "Solid", primitive: "Kobalte" },
]

export function ProblemSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="problem" className="section px-6 md:px-10" aria-labelledby="problem-heading">
      <p className="font-mono text-xs text-foreground-subtle tracking-[0.06em] uppercase mb-3">
        {dict.problem.eyebrow}
      </p>
      <h2 id="problem-heading" className="font-display font-bold text-3xl tracking-[-0.02em] text-foreground mb-3">
        {dict.problem.heading}
      </h2>
      <p className="prose-width mb-12 font-body text-lg text-foreground-muted leading-relaxed">{dict.problem.sub}</p>

      <div className="grid md:grid-cols-2 gap-8 items-start max-w-4xl">
        {/* ── Before panel ── */}
        <div className="rounded-xl p-5 bg-muted border border-border">
          <p className="font-mono text-xs text-destructive tracking-[0.06em] uppercase mb-4">
            {dict.problem.beforeLabel}
          </p>

          <div className="flex flex-col gap-3">
            {FRAGMENTS.map((item, i) => (
              <div
                key={item.name}
                className="rounded-lg p-3 bg-background"
                style={{
                  border: `1px solid oklch(from var(--border) l c h / ${0.4 + i * 0.1})`,
                  opacity: 1 - i * 0.06,
                }}
              >
                <p className="font-display font-semibold text-sm text-foreground mb-1">{item.name}</p>
                <p className="font-mono text-xs text-foreground-muted mb-2">{item.version}</p>
                <code className="block font-mono text-xs text-primary bg-muted rounded-xs py-1 px-2">
                  {item.install}
                </code>
              </div>
            ))}
          </div>

          <p className="font-body text-sm text-foreground-subtle leading-normal mt-4">{dict.problem.beforeFooter}</p>
        </div>

        {/* ── After panel ── */}
        <div
          className="rounded-xl p-5 bg-card"
          style={{
            border: "1px solid oklch(from var(--border) l c h / 0.5)",
          }}
        >
          <p className="font-mono text-xs text-primary tracking-[0.06em] uppercase mb-4">{dict.problem.afterLabel}</p>

          {/* Adapter cards + SVG lines converging to core hub */}
          <div className="relative flex flex-col gap-2 mb-4">
            {ADAPTERS.map((adapter) => (
              <div key={adapter.fw} className="rounded-md p-3 bg-muted border border-border">
                <p className="font-display font-semibold text-xs text-foreground">{adapter.fw}</p>
                <p className="font-mono text-foreground-subtle text-[9px]">{adapter.primitive}</p>
              </div>
            ))}

            {/* SVG convergence lines */}
            <svg aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
              <path
                d="M 100% 12.5% Q 110% 50% 100% 87.5%"
                fill="none"
                stroke={`oklch(from var(--primary) l c h / 0.25)`}
                strokeWidth="1"
              />
              <path
                d="M 100% 37.5% Q 108% 50% 100% 62.5%"
                fill="none"
                stroke={`oklch(from var(--primary) l c h / 0.25)`}
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Core hub */}
          <div className="rounded-lg p-4 bg-primary/[0.08] border border-primary/25">
            <p className="font-display font-bold text-base text-primary mb-1">@polyui/tokens + @polyui/core</p>
            <p className="font-mono text-xs text-foreground-muted">{dict.problem.coreDesc}</p>
          </div>

          <p className="font-body text-sm text-foreground-muted leading-normal mt-4">{dict.problem.afterFooter}</p>
        </div>
      </div>
    </section>
  )
}
