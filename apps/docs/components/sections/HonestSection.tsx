import type { Dictionary } from "@/lib/i18n"

/* ── ⑥ Honest section: Tradeoffs ──────────────────────────────────
   Four constraint cards rendered from dict.honest.constraints.
   No client-side state needed — pure server component.
────────────────────────────────────────────────────────────────── */

export function HonestSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="honest" className="section px-6 md:px-10" aria-labelledby="honest-heading">
      <p className="font-mono text-xs text-foreground-subtle tracking-[0.06em] uppercase mb-3">{dict.honest.eyebrow}</p>
      <h2 id="honest-heading" className="font-display font-bold text-3xl tracking-[-0.02em] text-foreground mb-3">
        {dict.honest.heading}
      </h2>
      <p className="prose-width mb-12 font-body text-lg text-foreground-muted leading-relaxed">{dict.honest.sub}</p>

      <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mb-12">
        {dict.honest.constraints.map((item, i) => (
          <div key={i} className="rounded-xl p-6 bg-card border border-border">
            <h3 className="font-display font-bold text-base text-foreground mb-2 leading-[1.2]">{item.title}</h3>
            <p className="font-body text-sm text-foreground-muted leading-[1.65]">{item.body}</p>
          </div>
        ))}
      </div>

      <p className="font-body text-sm text-foreground-subtle max-w-[42rem]">{dict.honest.footnote}</p>
    </section>
  )
}
