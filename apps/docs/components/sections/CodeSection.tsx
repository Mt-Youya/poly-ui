import { DIALOG_CODE, FRAMEWORK_LABELS } from "@/lib/framework-code"
import type { Dictionary } from "@/lib/i18n"

/* ── ⑤ Code：四框架并排代码 + 同一渲染结果 ─────────────────────
   用比登录卡更复杂的组件（Dialog）展示：
   即使是有状态交互，props 名称也保持一致，只是框架事件绑定不同。
   这是更强有力的证明。
────────────────────────────────────────────────────────────── */

const frameworks = ["react", "vue", "svelte", "solid"] as const

/* ── 简单语法高亮函数 ────────────────────────────────────────── */
function HighlightedLine({ text }: { text: string }) {
  // import / export / function 关键字
  if (/^(import|export|from|function|const|let|var|return)/.test(text.trim())) {
    return <span className="syntax-keyword">{text}</span>
  }
  // 注释
  if (text.trim().startsWith("//") || text.trim().startsWith("<!--")) {
    return <span className="syntax-comment">{text}</span>
  }
  // JSX/HTML 标签
  if (/<\/?[A-Z]/.test(text)) {
    return <span className="syntax-tag">{text}</span>
  }
  // props (variant=, :open=, bind:, @)
  if (/variant=|:open=|bind:|@|onClick/.test(text)) {
    return <span className="syntax-prop">{text}</span>
  }
  return <span>{text}</span>
}

export function CodeSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="code" className="section px-6 md:px-10" aria-labelledby="code-heading">
      <p className="font-mono text-xs text-foreground-subtle tracking-[0.06em] uppercase mb-3">{dict.code.eyebrow}</p>
      <h2 id="code-heading" className="font-display font-bold text-3xl tracking-[-0.02em] text-foreground mb-3">
        {dict.code.heading}
      </h2>
      <p className="prose-width mb-10 font-body text-lg text-foreground-muted leading-relaxed">{dict.code.sub}</p>

      {/* Four framework code panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {frameworks.map((fw) => (
          <div key={fw} className="rounded-xl overflow-hidden flex flex-col bg-background border border-border">
            {/* File header */}
            <div
              className="flex items-center gap-2 px-4 py-2.5"
              style={{ borderBottom: `1px solid oklch(from var(--border) l c h / 0.5)` }}
            >
              {/* macOS traffic lights */}
              <div className="flex gap-1">
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <span key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                ))}
              </div>
              <span className="font-mono text-xs text-foreground-muted ml-1">{FRAMEWORK_LABELS[fw]}</span>
            </div>

            {/* Code block */}
            <pre className="p-4 flex-1 overflow-x-auto font-mono text-xs text-foreground-muted m-0 leading-[1.7]">
              <code>
                {DIALOG_CODE[fw].split("\n").map((line, i) => (
                  <div key={i}>
                    <HighlightedLine text={line} />
                  </div>
                ))}
              </code>
            </pre>
          </div>
        ))}
      </div>

      {/* Render label + dialog preview */}
      <div className="flex flex-col items-center gap-3">
        <p className="font-mono text-xs text-foreground-subtle">{dict.code.renderLabel}</p>

        {/* Dialog card mock */}
        <div
          className="w-full max-w-sm rounded-xl overflow-hidden bg-card border border-border"
          style={{ boxShadow: "0 8px 24px oklch(0% 0 0 / 0.25)" }}
        >
          {/* Dialog header */}
          <div
            className="flex items-center justify-between px-5 py-4"
            style={{ borderBottom: `1px solid oklch(from var(--border) l c h / 0.5)` }}
          >
            <h3 className="font-display font-bold text-lg text-foreground">{dict.code.dialogHeading}</h3>
            <span className="font-body text-base text-foreground-subtle cursor-default leading-none">╳</span>
          </div>

          {/* Dialog body */}
          <div className="px-5 py-4">
            <p className="font-body text-sm text-foreground-muted mb-5">{dict.code.dialogBody}</p>
            <button
              tabIndex={-1}
              className="w-full py-2.5 bg-destructive text-destructive-foreground rounded-md font-body font-semibold text-sm cursor-default border-0"
            >
              {dict.code.dialogBtn}
            </button>
          </div>
        </div>

        {/* Footer note */}
        <p className="font-body text-sm text-foreground-subtle">{dict.code.footerNote}</p>
      </div>
    </section>
  )
}
